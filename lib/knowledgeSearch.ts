import knowledgeBase from "@/data/knowledge.json";
import type { KnowledgeEntry } from "@/types";

const FALLBACK_ANSWER = "I'm sorry, I don't have information about that yet.";

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "do", "does", "did",
  "what", "who", "where", "when", "why", "how", "can", "could", "would",
  "will", "you", "your", "yours", "i", "me", "my", "to", "of", "in",
  "on", "for", "with", "about", "tell", "me", "please", "and", "or",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 0 && !STOP_WORDS.has(word));
}

/**
 * Scores a knowledge base entry against a tokenized user query.
 * Each matching keyword or question token contributes to the score,
 * with exact keyword phrase matches weighted higher than single-token overlap.
 */
function scoreEntry(entry: KnowledgeEntry, query: string, queryTokens: string[]): number {
  let score = 0;
  const lowerQuery = query.toLowerCase();

  for (const keyword of entry.keywords) {
    if (lowerQuery.includes(keyword.toLowerCase())) {
      score += 5;
    }
  }

  const entryTokens = new Set([
    ...tokenize(entry.question),
    ...entry.keywords.flatMap((keyword) => tokenize(keyword)),
  ]);

  for (const token of queryTokens) {
    if (entryTokens.has(token)) {
      score += 1;
    }
  }

  return score;
}

/**
 * Searches the local JSON knowledge base for the best-matching answer.
 * This function is intentionally isolated so the matching strategy
 * (currently simple keyword scoring) can be swapped for a real LLM
 * or a proper RAG pipeline later without touching the API route or UI.
 */
export function searchKnowledgeBase(query: string): string {
  const trimmed = query.trim();
  if (!trimmed) {
    return FALLBACK_ANSWER;
  }

  const queryTokens = tokenize(trimmed);
  const entries = knowledgeBase as KnowledgeEntry[];

  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    const score = scoreEntry(entry, trimmed, queryTokens);
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return bestEntry.answer;
  }

  return FALLBACK_ANSWER;
}
