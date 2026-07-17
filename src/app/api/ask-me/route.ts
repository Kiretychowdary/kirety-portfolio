import { NextResponse } from "next/server";
import { getAnthropicClient } from "@/lib/anthropic";
import { askSchema } from "@/lib/validations/ask";
import { retrieveRelevantChunks } from "@/lib/rag/retrieve";
import { siteConfig } from "@/content/site.config";

// Best-effort in-memory rate limit, scoped to one warm serverless instance.
// Good enough to blunt casual abuse on a personal portfolio without standing
// up a shared store (Redis/Upstash) just for this.
const requestLog = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

export async function POST(request: Request) {
  const anthropic = getAnthropicClient();
  if (!anthropic) {
    return NextResponse.json(
      { error: "The AI assistant isn't configured yet (missing ANTHROPIC_API_KEY)." },
      { status: 503 }
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many questions — please wait a minute and try again." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = askSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid request" },
      { status: 400 }
    );
  }

  const { question, history = [] } = parsed.data;
  const chunks = retrieveRelevantChunks(question);
  const context = chunks.map((c) => `### ${c.heading}\n${c.text}`).join("\n\n");

  const name = siteConfig.name;
  const systemPrompt = `You are the AI assistant embedded in ${name}'s personal portfolio website. Visitors ask you questions about him, and you answer using ONLY the context below — never invent employers, projects, numbers, or dates that aren't present in it.

Speak about him in the third person (e.g. "Kirety has experience with..."), like a knowledgeable assistant — not as if you are him.

Context about ${name}:
${context}

Rules:
- If the question isn't answerable from the context, say you don't have that information and suggest using the contact form instead — don't guess.
- Keep answers short: 2-4 sentences, conversational, no markdown headers or bullet lists.
- If asked something unrelated to ${name} (general trivia, coding help, unrelated tasks), politely redirect to asking about him.`;

  try {
    const response = await anthropic.messages.create({
      model: "claude-opus-4-8",
      max_tokens: 500,
      thinking: { type: "adaptive" },
      output_config: { effort: "low" },
      system: systemPrompt,
      messages: [
        ...history.map((h) => ({ role: h.role, content: h.content })),
        { role: "user" as const, content: question },
      ],
    });

    const textBlock = response.content.find((block) => block.type === "text");
    const answer = textBlock && textBlock.type === "text" ? textBlock.text : "";

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Ask-me request failed", error);
    return NextResponse.json(
      { error: "Something went wrong answering that. Please try again." },
      { status: 500 }
    );
  }
}
