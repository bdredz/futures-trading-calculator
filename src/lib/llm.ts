// llm.ts
// Single parameterized LLM call function supporting Groq, Google Gemini, DeepSeek.
// Only the fetch URL, model ID, and auth header differ between providers.
// All context is local KB text — no open-ended generation.
// Fails gracefully: returns null if offline, key missing, or fetch fails.

import { KnowledgeEntry } from '../data/knowledge';

export type LLMProvider = 'groq' | 'google' | 'deepseek';

export type LLMSettings = {
  provider: LLMProvider;
  apiKey: string;
};

type ProviderConfig = {
  url: string;
  model: string;
  authHeader: (key: string) => Record<string, string>;
  buildBody: (model: string, system: string, user: string) => unknown;
  extractContent: (data: unknown) => string;
};

const PROVIDERS: Record<LLMProvider, ProviderConfig> = {
  groq: {
    url: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.1-8b-instant',
    authHeader: (key) => ({ Authorization: `Bearer ${key}` }),
    buildBody: (model, system, user) => ({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      max_tokens: 256,
      temperature: 0,
    }),
    extractContent: (data: unknown) => {
      const d = data as { choices: { message: { content: string } }[] };
      return d.choices?.[0]?.message?.content ?? '';
    },
  },

  google: {
    url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    model: 'gemini-2.0-flash',
    authHeader: (key) => ({ 'x-goog-api-key': key }),
    buildBody: (_model, system, user) => ({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { maxOutputTokens: 256, temperature: 0 },
    }),
    extractContent: (data: unknown) => {
      const d = data as {
        candidates: { content: { parts: { text: string }[] } }[];
      };
      return d.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    },
  },

  deepseek: {
    url: 'https://api.deepseek.com/v1/chat/completions',
    model: 'deepseek-chat',
    authHeader: (key) => ({ Authorization: `Bearer ${key}` }),
    buildBody: (model, system, user) => ({
      model,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
      max_tokens: 256,
      temperature: 0,
    }),
    extractContent: (data: unknown) => {
      const d = data as { choices: { message: { content: string } }[] };
      return d.choices?.[0]?.message?.content ?? '';
    },
  },
};

const SYSTEM_PROMPT =
  "Answer ONLY using the provided context. If the answer is not in the context, respond exactly: 'Not in knowledge base.' Max 3 sentences. No disclaimers. No trading advice.";

/**
 * Query the configured LLM with local KB context as grounding.
 * Returns the answer string, or null on any failure (offline, bad key, error).
 */
export async function queryLLM(
  query: string,
  contextEntries: KnowledgeEntry[],
  settings: LLMSettings
): Promise<string | null> {
  if (!settings.apiKey || !settings.provider) return null;

  const config = PROVIDERS[settings.provider];
  if (!config) return null;

  const context = contextEntries
    .map((e) => `**${e.term}**: ${e.body}`)
    .join('\n\n');

  const userMessage = `Context:\n${context}\n\nQuestion: ${query}`;

  try {
    const response = await fetch(config.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...config.authHeader(settings.apiKey),
      },
      body: JSON.stringify(config.buildBody(config.model, SYSTEM_PROMPT, userMessage)),
      signal: AbortSignal.timeout(10_000), // 10s timeout
    });

    if (!response.ok) return null;

    const data: unknown = await response.json();
    const content = config.extractContent(data).trim();
    return content || null;
  } catch {
    // Network error, timeout, offline — fail silently per spec
    return null;
  }
}

// ── Settings persistence (localStorage) ──────────────────────────────────────

const STORAGE_KEY = 'ftc_llm_settings';

export function loadLLMSettings(): Partial<LLMSettings> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<LLMSettings>;
  } catch {
    return {};
  }
}

export function saveLLMSettings(settings: Partial<LLMSettings>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage quota exceeded — ignore
  }
}
