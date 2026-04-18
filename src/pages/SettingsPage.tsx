import { useState, useEffect } from 'react';
import { loadLLMSettings, saveLLMSettings, LLMProvider } from '../lib/llm';
import { Key, Eye, EyeOff, CheckCircle, AlertCircle } from '../components/ui/Icons';

const PROVIDERS: { id: LLMProvider; label: string; model: string; link: string }[] = [
  {
    id: 'groq',
    label: 'Groq',
    model: 'llama-3.1-8b-instant',
    link: 'https://console.groq.com/keys',
  },
  {
    id: 'google',
    label: 'Google Gemini',
    model: 'gemini-2.0-flash',
    link: 'https://aistudio.google.com/app/apikey',
  },
  {
    id: 'deepseek',
    label: 'DeepSeek',
    model: 'deepseek-chat',
    link: 'https://platform.deepseek.com/api_keys',
  },
];

export default function SettingsPage() {
  const [provider, setProvider] = useState<LLMProvider>('groq');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load persisted settings on mount
  useEffect(() => {
    const s = loadLLMSettings();
    if (s.provider) setProvider(s.provider);
    if (s.apiKey) setApiKey(s.apiKey);
  }, []);

  function handleSave() {
    saveLLMSettings({ provider, apiKey: apiKey.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function handleClear() {
    setApiKey('');
    saveLLMSettings({ provider, apiKey: '' });
    setSaved(false);
  }

  const selected = PROVIDERS.find((p) => p.id === provider);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="space-y-0.5">
        <h2 className="text-xl font-light text-white">Settings</h2>
        <p className="text-[#666] text-xs">API key stored locally in your browser. Never sent anywhere except your chosen provider.</p>
      </div>

      {/* LLM card */}
      <div className="bg-surface border border-[#2A2A2A] rounded-xl p-6 hover:border-[#3A3A3A] transition-all duration-300">
        <div className="flex items-center justify-between mb-5 border-b border-[#1F1F1F] pb-3">
          <h3 className="text-[#E0E0E0] font-medium tracking-wide text-sm uppercase flex items-center gap-2">
            <Key size={14} className="text-accent" />
            LLM Enhancement
          </h3>
          <span className="text-[10px] text-[#555] uppercase tracking-wider">Optional</span>
        </div>

        <div className="space-y-5">
          {/* Provider selector */}
          <div>
            <label className="label">Provider</label>
            <div className="grid grid-cols-3 gap-2">
              {PROVIDERS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProvider(p.id)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border text-xs transition-all duration-200 ${
                    provider === p.id
                      ? 'bg-accent/10 border-accent text-accent'
                      : 'bg-base border-[#2A2A2A] text-[#888] hover:border-[#444]'
                  }`}
                >
                  <span className="font-semibold">{p.label}</span>
                  <span className="text-[10px] opacity-60 font-mono">{p.model}</span>
                </button>
              ))}
            </div>
          </div>

          {/* API key */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="label mb-0">API Key</label>
              {selected && (
                <a
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-accent hover:underline"
                >
                  Get {selected.label} key ↗
                </a>
              )}
            </div>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={`${selected?.label ?? 'Provider'} API key…`}
                className="input-field pr-12 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#555] hover:text-[#E0E0E0] transition-colors"
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="text-[10px] text-[#444] mt-1.5">
              Stored in localStorage. Only sent to {selected?.label ?? 'provider'} when you run a search.
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={!apiKey.trim()}
              className="flex-1 btn-accent py-2.5 text-sm font-semibold disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
            >
              {saved ? (
                <>
                  <CheckCircle size={15} />
                  Saved
                </>
              ) : (
                'Save Settings'
              )}
            </button>
            {apiKey && (
              <button
                onClick={handleClear}
                className="px-4 py-2.5 text-sm text-[#666] hover:text-[#E0E0E0] border border-[#2A2A2A] hover:border-[#444] rounded-lg transition-all"
              >
                Clear Key
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Privacy card */}
      <div className="bg-elevated border border-[#1F1F1F] rounded-xl p-5 space-y-3">
        <h4 className="text-[#E0E0E0] text-sm font-medium">Privacy &amp; Data</h4>
        <ul className="space-y-2">
          {[
            'Risk calculator: 100% offline. No network calls.',
            'Local search (Fuse.js): 100% offline. No network calls.',
            'LLM: Only the query + top 3 KB entries sent to your provider.',
            'API key stored in your browser localStorage only.',
            'No analytics, telemetry, or tracking of any kind.',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-[#666]">
              <span className="text-accent mt-0.5 shrink-0">✓</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* System info */}
      <div className="bg-elevated border border-[#1F1F1F] rounded-xl p-5">
        <h4 className="text-[#E0E0E0] text-sm font-medium mb-3">System</h4>
        <div className="space-y-1.5 text-xs text-[#555] font-mono">
          <div className="flex justify-between">
            <span>Contracts</span><span className="text-[#888]">79</span>
          </div>
          <div className="flex justify-between">
            <span>KB entries</span><span className="text-[#888]">155</span>
          </div>
          <div className="flex justify-between">
            <span>Sectors</span><span className="text-[#888]">7</span>
          </div>
          <div className="flex justify-between">
            <span>Version</span><span className="text-[#888]">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Mode</span>
            <span className="text-accent">
              {navigator.onLine ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>
      </div>

      {/* Offline note */}
      <div className="flex items-start gap-2 text-[#444] text-[10px]">
        <AlertCircle size={12} className="mt-0.5 shrink-0" />
        <p>LLM answers require internet. If offline, local Fuse results are always shown. Calculator and search never need internet.</p>
      </div>
    </div>
  );
}
