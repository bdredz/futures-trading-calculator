// search.ts
// Local Fuse.js search layer over knowledge.ts entries.
// Zero network calls. Always available offline.
// Field weights: term 0.5 | aliases 0.3 | body 0.2 (per spec).

import Fuse from 'fuse.js';
import { knowledge, KnowledgeEntry } from '../data/knowledge';

const fuse = new Fuse<KnowledgeEntry>(knowledge, {
  includeScore: true,
  threshold: 0.45,         // permissive enough to match typos/shorthand
  minMatchCharLength: 2,
  keys: [
    { name: 'term',    weight: 0.5 },
    { name: 'aliases', weight: 0.3 },
    { name: 'body',    weight: 0.2 },
  ],
});

export type SearchResult = {
  item: KnowledgeEntry;
  score: number; // 0 = perfect, 1 = worst
};

/** Return top N local Fuse matches for a query. */
export function localSearch(query: string, limit = 5): SearchResult[] {
  if (!query.trim()) return [];
  const raw = fuse.search(query.trim(), { limit });
  return raw.map((r) => ({
    item: r.item,
    score: r.score ?? 1,
  }));
}

/** Return top N items as full KnowledgeEntry objects (for LLM context). */
export function getContextEntries(query: string, limit = 3): KnowledgeEntry[] {
  return localSearch(query, limit).map((r) => r.item);
}
