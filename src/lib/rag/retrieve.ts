import { buildKnowledgeBase, type KnowledgeChunk } from "@/lib/rag/knowledge";

const STOPWORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "and", "or",
  "of", "to", "in", "on", "at", "for", "with", "about", "what", "who",
  "how", "does", "do", "did", "your", "you", "his", "her", "their", "it",
  "this", "that", "he", "she", "they", "i", "me", "my", "can", "tell",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 1 && !STOPWORDS.has(word));
}

/**
 * Lightweight retrieval step: scores each chunk by term-frequency overlap
 * with the query. No embeddings/vector DB — the corpus is small (a single
 * person's resume/portfolio), so exact + partial keyword matching retrieves
 * the right chunks without an external embeddings provider.
 */
export function retrieveRelevantChunks(query: string, topK = 5): KnowledgeChunk[] {
  const queryTerms = tokenize(query);
  const knowledgeBase = buildKnowledgeBase();

  if (queryTerms.length === 0) return knowledgeBase.slice(0, topK);

  const scored = knowledgeBase.map((chunk) => {
    const chunkTerms = tokenize(`${chunk.heading} ${chunk.text}`);
    let score = 0;
    for (const term of queryTerms) {
      for (const chunkTerm of chunkTerms) {
        if (chunkTerm === term) score += 2;
        else if (chunkTerm.includes(term) || term.includes(chunkTerm)) score += 1;
      }
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const top = scored.filter((s) => s.score > 0).slice(0, topK);
  // Fall back to a sensible default context (identity + about) if nothing matched,
  // so off-topic-but-plausible questions still get a grounded, honest answer.
  if (top.length === 0) {
    return knowledgeBase.filter((c) => c.id === "identity" || c.id === "about");
  }
  return top.map((s) => s.chunk);
}
