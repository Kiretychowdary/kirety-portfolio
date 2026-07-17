import { NextResponse } from "next/server";
import { getPusherServer } from "@/lib/pusher/server";

// Authorizes presence-channel subscriptions for the anonymous visitor counter.
// No real identity is needed — each browser tab gets a random presence id.
export async function POST(request: Request) {
  const pusher = getPusherServer();
  if (!pusher) {
    return NextResponse.json({ error: "Realtime not configured" }, { status: 503 });
  }

  const form = await request.formData();
  const socketId = form.get("socket_id")?.toString();
  const channelName = form.get("channel_name")?.toString();

  if (!socketId || !channelName || !channelName.startsWith("presence-")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const authResponse = pusher.authorizeChannel(socketId, channelName, {
    user_id: crypto.randomUUID(),
    user_info: {},
  });

  return NextResponse.json(authResponse);
}
