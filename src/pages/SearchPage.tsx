import { useState, useCallback, useRef } from 'react';
import { localSearch, getContextEntries, SearchResult } from '../lib/search';
import { queryLLM, loadLLMSettings, LLMProvider } from '../lib/llm';
import { KnowledgeEntry } from '../data/knowledge';
import { Search, Loader, AlertCircle } from '../components/ui/Icons';

const PROVIDER_LABELS: Record<LLMProvider, string> = {
  groq: 'Groq',
  google: 'Gemini',
  deepseek: 'DeepSeek',
};

const CATEGORY_LABELS: Record<string, string> = {
  basics: 'Basics',
  'market-structure': 'Market Structure',
  contracts: 'Contracts',
  risk: 'Risk',
  margin: 'Margin',
  orders: 'Orders',
  execution: 'Execution',
  sessions: 'Sessions',
  settlement: 'Settlement',
  rollover: 'Rollover',
  spreads: 'Spreads',
  delivery: 'Delivery',
  'options-on-futures': 'Options',
  regulation: 'Regulation',
  platform: 'Platform',
};

// ── Result Card ───────────────────────────────────────────────────────────────

function ResultCard({ item, score }: { item: KnowledgeEntry; score: number }) {
  const relevance = Math.round((1 - score) * 100);
  return (
    <div className="bg-surface border border-[#2A2A2A] rounded-xl p-5 hover:border-[#3A3A3A] transition-all duration-200 animate-slide-up">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-[#E0E0E0] font-medium text-sm">{item.term}</h3>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] text-[#666] uppercase tracking-wider bg-elevated px-2 py-0.5 rounded">
            {CATEGORY_LABELS[item.category] ?? item.category}
          </span>
          <span className="text-[10px] text-[#555] font-mono">{relevance}%</span>
        </div>
      </div>
      <p className="text-[#888] text-xs leading-relaxed mb-3">{item.body}</p>
      {item.aliases.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {item.aliases.map((a) => (
            <span key={a} className="text-[10px] text-[#555] bg-elevated px-2 py-0.5 rounded border border-[#2A2A2A]">
              {a}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── LLM Answer ────────────────────────────────────────────────────────────────

function LLMAnswer({
  answer,
  provider,
  loading,
  error,
}: {
  answer: string | null;
  provider: LLMProvider | undefined;
  loading: boolean;
  error: string | null;
}) {
  if (!provider) return null;

  return (
    <div className="bg-accent/5 border border-accent/20 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        <span className="text-[10px] uppercase tracking-wider text-accent font-bold">
          {PROVIDER_LABELS[provider]} · Grounded Answer
        </span>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-[#666] text-sm">
          <Loader size={14} />
          <span>Asking {PROVIDER_LABELS[provider]}…</span>
        </div>
      )}

      {!loading && error && (
        <div className="flex items-center gap-2 text-[#FF9500] text-sm">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && answer && (
        <p className="text-[#E0E0E0] text-sm leading-relaxed">{answer}</p>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [llmAnswer, setLlmAnswer] = useState<string | null>(null);
  const [llmLoading, setLlmLoading] = useState(false);
  const [llmError, setLlmError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const settings = loadLLMSettings();
  const hasLLM = !!(settings.apiKey && settings.provider);

  const runSearch = useCallback(
    async (q: string) => {
      if (!q.trim()) return;
      setSearched(true);

      // Local Fuse search — always
      const fuseResults = localSearch(q, 5);
      setResults(fuseResults);

      // LLM enhancement — only if key configured
      if (hasLLM && settings.provider && settings.apiKey) {
        setLlmLoading(true);
        setLlmAnswer(null);
        setLlmError(null);

        const context = getContextEntries(q, 3);
        if (context.length === 0) {
          setLlmLoading(false);
          setLlmAnswer('Not in knowledge base.');
          return;
        }

        const answer = await queryLLM(q, context, {
          provider: settings.provider as LLMProvider,
          apiKey: settings.apiKey,
        });

        setLlmLoading(false);
        if (!answer) {
          setLlmError('LLM unavailable — showing local results only.');
        } else {
          setLlmAnswer(answer);
        }
      }
    },
    [hasLLM, settings.apiKey, settings.provider]
  );

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') runSearch(query);
  }

  function handleClear() {
    setQuery('');
    setResults([]);
    setLlmAnswer(null);
    setLlmError(null);
    setSearched(false);
    inputRef.current?.focus();
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="space-y-0.5">
        <h2 className="text-xl font-light text-white">Knowledge Search</h2>
        <p className="text-[#666] text-xs">
          155 entries · local-first · {hasLLM ? `${PROVIDER_LABELS[settings.provider as LLMProvider]} enhanced` : 'offline'}
        </p>
      </div>

      {/* Search input */}
      <div className="relative">
        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666] pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search: tick, margin call, rollover, DOM…"
          className="w-full bg-surface border border-[#2A2A2A] text-[#E0E0E0] rounded-xl pl-11 pr-24 py-3.5 text-sm outline-none focus:border-accent transition-colors placeholder:text-[#444]"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          {query && (
            <button
              onClick={handleClear}
              className="text-[#555] hover:text-[#E0E0E0] transition-colors text-xs"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => runSearch(query)}
            disabled={!query.trim()}
            className="bg-accent/10 border border-accent text-accent text-xs px-3 py-1.5 rounded-lg hover:bg-accent hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Search
          </button>
        </div>
      </div>

      {/* Quick chips */}
      {!searched && (
        <div className="flex flex-wrap gap-2">
          {['tick value', 'margin call', 'rollover', 'DOM', 'VWAP', 'R-multiple', 'contango', 'front month'].map(
            (term) => (
              <button
                key={term}
                onClick={() => {
                  setQuery(term);
                  runSearch(term);
                }}
                className="text-xs text-[#666] bg-elevated border border-[#2A2A2A] px-3 py-1.5 rounded-lg hover:border-[#444] hover:text-[#E0E0E0] transition-all"
              >
                {term}
              </button>
            )
          )}
        </div>
      )}

      {/* LLM answer (above local results) */}
      {searched && hasLLM && (
        <LLMAnswer
          answer={llmAnswer}
          provider={settings.provider as LLMProvider | undefined}
          loading={llmLoading}
          error={llmError}
        />
      )}

      {/* Local results */}
      {results.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-[#555] font-bold">
              Local matches
            </span>
            <span className="text-[10px] text-[#444]">({results.length})</span>
          </div>
          {results.map(({ item, score }) => (
            <ResultCard key={item.id} item={item} score={score} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {searched && results.length === 0 && !llmLoading && (
        <div className="text-center py-12">
          <p className="text-[#444] text-sm mb-1">No matches found for "{query}"</p>
          <p className="text-[#333] text-xs">Try a shorter term or a synonym.</p>
        </div>
      )}

      {/* No API key notice */}
      {!hasLLM && (
        <div className="bg-elevated border border-[#2A2A2A] rounded-xl p-4 flex items-start gap-3">
          <span className="text-[#555] mt-0.5"><AlertCircle size={14} /></span>
          <p className="text-[#555] text-xs leading-relaxed">
            Add an API key in{' '}
            <a href="/settings" className="text-accent underline">Settings</a>{' '}
            to enable AI-enhanced answers. Local search works without it.
          </p>
        </div>
      )}
    </div>
  );
}
