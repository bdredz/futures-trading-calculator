import { useState, useMemo, useCallback } from 'react';
import {
  contracts,
  contractsBySector,
  sectorLabels,
  sectorOrder,
  ContractSpec,
} from '../data/contracts';
import { calculate, fmtDollar, fmtNum, CalcInputs, CalcOutputs } from '../lib/calcEngine';
import { formatTickSize } from '../lib/tickParser';
import { AlertCircle, Info } from '../components/ui/Icons';

// ── Sub-components ────────────────────────────────────────────────────────────

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-[#888888] text-xs font-medium mb-2 uppercase tracking-wider">
      {children}
    </label>
  );
}

function NumInput({
  placeholder,
  value,
  onChange,
  step,
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  step?: string;
}) {
  return (
    <input
      type="number"
      inputMode="decimal"
      placeholder={placeholder}
      value={value}
      step={step ?? 'any'}
      onChange={(e) => onChange(e.target.value)}
      className="input-field"
    />
  );
}

function OutputRow({
  label,
  value,
  highlight,
  large,
  dim,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  large?: boolean;
  dim?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[#1F1F1F] last:border-0">
      <span className={`text-sm ${dim ? 'text-[#666]' : 'text-[#888]'}`}>{label}</span>
      <span
        className={`font-mono font-medium ${large ? 'text-lg' : 'text-base'} ${
          highlight ? 'text-accent' : dim ? 'text-[#666]' : 'text-[#E0E0E0]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

// ── Symbol Dropdown ───────────────────────────────────────────────────────────

function SymbolDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (symbol: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');

  const filtered = useMemo(() => {
    if (!filter.trim()) return null;
    const q = filter.toLowerCase();
    return contracts.filter(
      (c) =>
        c.symbol.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q)
    );
  }, [filter]);

  const selected = contracts.find((c) => c.symbol === value);

  function pick(symbol: string) {
    onChange(symbol);
    setOpen(false);
    setFilter('');
  }

  return (
    <div className="relative">
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full bg-base border border-[#2A2A2A] text-[#E0E0E0] rounded-lg px-4 py-3 text-sm text-left flex items-center justify-between hover:border-[#444] transition-colors outline-none focus:border-accent"
      >
        {selected ? (
          <span>
            <span className="font-mono font-semibold text-accent">{selected.symbol}</span>
            <span className="text-[#666] ml-2 text-xs">{selected.name}</span>
          </span>
        ) : (
          <span className="text-[#444]">Select a contract…</span>
        )}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`text-[#666] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-10" onClick={() => { setOpen(false); setFilter(''); }} />
          <div className="absolute top-full mt-1 left-0 right-0 z-20 bg-surface border border-[#2A2A2A] rounded-xl shadow-card overflow-hidden animate-slide-up">
            {/* Search filter */}
            <div className="p-2 border-b border-[#1F1F1F]">
              <input
                autoFocus
                type="text"
                placeholder="Search symbol or name…"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full bg-base border border-[#2A2A2A] text-[#E0E0E0] rounded-lg px-3 py-2 text-sm outline-none focus:border-accent placeholder:text-[#444]"
              />
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto">
              {filtered ? (
                // Filtered flat list
                filtered.length > 0 ? (
                  filtered.map((c) => (
                    <DropdownItem key={c.symbol} spec={c} onPick={pick} selected={value} />
                  ))
                ) : (
                  <p className="text-[#666] text-xs text-center py-4">No contracts found</p>
                )
              ) : (
                // Grouped by sector
                sectorOrder.map((sector) => {
                  const group = contractsBySector[sector];
                  if (!group || group.length === 0) return null;
                  return (
                    <div key={sector}>
                      <div className="px-3 py-1.5 bg-elevated sticky top-0">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#666]">
                          {sectorLabels[sector]}
                        </span>
                      </div>
                      {group.map((c) => (
                        <DropdownItem key={c.symbol} spec={c} onPick={pick} selected={value} />
                      ))}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function DropdownItem({
  spec,
  onPick,
  selected,
}: {
  spec: ContractSpec;
  onPick: (s: string) => void;
  selected: string;
}) {
  const isActive = spec.symbol === selected;
  return (
    <button
      type="button"
      onClick={() => onPick(spec.symbol)}
      className={`w-full px-3 py-2.5 flex items-center gap-3 text-left hover:bg-elevated transition-colors ${
        isActive ? 'bg-accent/5' : ''
      }`}
    >
      <span className={`font-mono text-sm font-semibold w-12 shrink-0 ${isActive ? 'text-accent' : 'text-[#E0E0E0]'}`}>
        {spec.symbol}
      </span>
      <span className="text-xs text-[#666] truncate flex-1">{spec.name}</span>
      {spec.variant && (
        <span className="text-[9px] uppercase tracking-wider text-[#444] bg-[#1A1A1A] px-1.5 py-0.5 rounded shrink-0">
          {spec.variant}
        </span>
      )}
    </button>
  );
}

// ── Contract Info Strip ───────────────────────────────────────────────────────

function ContractInfo({ spec }: { spec: ContractSpec }) {
  return (
    <div className="bg-elevated border border-[#1F1F1F] rounded-lg px-4 py-3 flex flex-wrap gap-x-6 gap-y-1 text-xs">
      <span className="text-[#666]">
        Exchange: <span className="text-[#E0E0E0] font-mono">{spec.exchange}</span>
      </span>
      <span className="text-[#666]">
        Size: <span className="text-[#E0E0E0] font-mono">{spec.size}</span>
      </span>
      <span className="text-[#666]">
        Tick: <span className="text-[#E0E0E0] font-mono">{formatTickSize(spec.tickSize)}</span>
      </span>
      <span className="text-[#666]">
        $/tick: <span className="text-accent font-mono">{fmtDollar(spec.tickValue)}</span>
      </span>
      {spec.pointValue !== null && (
        <span className="text-[#666]">
          $/pt: <span className="text-[#E0E0E0] font-mono">{fmtDollar(spec.pointValue)}</span>
        </span>
      )}
      {spec.displayFormat && spec.displayFormat !== 'decimal' && (
        <span className="text-[#FF9500] flex items-center gap-1">
          <Info size={11} />
          {spec.displayFormat === 'cents-per-bushel'
            ? 'Enter prices in cents/bu'
            : spec.displayFormat === 'yield-bps'
            ? 'Yield in basis points'
            : 'Treasury fractional prices'}
        </span>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

const EMPTY: CalcInputs = { entry: 0, stop: 0, contracts: 1, target: undefined };

export default function CalcPage() {
  const [symbol, setSymbol] = useState('ES');
  const [entry, setEntry] = useState('');
  const [stop, setStop] = useState('');
  const [numContracts, setNumContracts] = useState('1');
  const [target, setTarget] = useState('');

  const spec = contracts.find((c) => c.symbol === symbol);

  const result: CalcOutputs = useMemo(() => {
    if (!spec) return { ...EMPTY, valid: false, error: 'Select a contract' } as unknown as CalcOutputs;
    const e = parseFloat(entry);
    const s = parseFloat(stop);
    const n = parseFloat(numContracts);
    const t = target.trim() ? parseFloat(target) : undefined;
    return calculate(spec, { entry: e, stop: s, contracts: n, target: t });
  }, [spec, entry, stop, numContracts, target]);

  const handleSymbolChange = useCallback((sym: string) => {
    setSymbol(sym);
    setEntry('');
    setStop('');
    setTarget('');
  }, []);

  const hasInputs = entry !== '' && stop !== '' && numContracts !== '';

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Page header */}
      <div className="space-y-0.5">
        <h2 className="text-xl font-light text-white">Risk Calculator</h2>
        <p className="text-[#666] text-xs">Live, offline, zero network.</p>
      </div>

      {/* ── Inputs card ── */}
      <div className="bg-surface border border-[#2A2A2A] rounded-xl p-6 hover:border-[#3A3A3A] transition-all duration-300">
        <div className="flex items-center justify-between mb-4 border-b border-[#1F1F1F] pb-3">
          <h3 className="text-[#E0E0E0] font-medium tracking-wide text-sm uppercase">
            <span className="bg-[#2A2A2A] text-[#888] text-[10px] px-1.5 py-0.5 rounded mr-2">01</span>
            Contract &amp; Prices
          </h3>
        </div>

        <div className="space-y-4">
          {/* Symbol */}
          <div>
            <Label>Symbol</Label>
            <SymbolDropdown value={symbol} onChange={handleSymbolChange} />
          </div>

          {/* Contract info strip */}
          {spec && <ContractInfo spec={spec} />}

          {/* Prices grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Entry Price</Label>
              <NumInput
                placeholder={spec?.displayFormat === 'cents-per-bushel' ? '600.25' : '5250.00'}
                value={entry}
                onChange={setEntry}
              />
            </div>
            <div>
              <Label>Stop Price</Label>
              <NumInput
                placeholder={spec?.displayFormat === 'cents-per-bushel' ? '596.50' : '5240.00'}
                value={stop}
                onChange={setStop}
              />
            </div>
          </div>

          {/* Contracts + Target */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label># Contracts</Label>
              <NumInput placeholder="1" value={numContracts} onChange={setNumContracts} step="1" />
            </div>
            <div>
              <Label>Target Price <span className="normal-case text-[#555]">(optional)</span></Label>
              <NumInput
                placeholder={spec?.displayFormat === 'cents-per-bushel' ? '612.00' : '5275.00'}
                value={target}
                onChange={setTarget}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Results card ── */}
      <div className="bg-surface border border-[#2A2A2A] rounded-xl p-6 transition-all duration-300">
        <div className="flex items-center justify-between mb-4 border-b border-[#1F1F1F] pb-3">
          <h3 className="text-[#E0E0E0] font-medium tracking-wide text-sm uppercase">
            <span className="bg-[#2A2A2A] text-[#888] text-[10px] px-1.5 py-0.5 rounded mr-2">02</span>
            Risk Output
          </h3>
          {hasInputs && result.valid && (
            <span className="text-[10px] text-accent uppercase tracking-wider font-medium">Live</span>
          )}
        </div>

        {!hasInputs ? (
          <div className="text-center py-8">
            <p className="text-[#444] text-sm">Enter entry, stop, and contracts above.</p>
          </div>
        ) : !result.valid ? (
          <div className="flex items-center gap-2 text-[#FF9500] py-4">
            <AlertCircle size={16} />
            <span className="text-sm">{result.error}</span>
          </div>
        ) : (
          <div className="space-y-0">
            {/* Primary risk */}
            <OutputRow
              label="Total $ Risk"
              value={fmtDollar(result.totalDollarRisk)}
              highlight
              large
            />
            <OutputRow
              label="$ Risk / Contract"
              value={fmtDollar(result.dollarRiskPerContract)}
            />

            {/* Tick & point breakdown */}
            <div className="pt-1">
              <OutputRow
                label="Point Risk"
                value={fmtNum(result.pointRisk, 4)}
              />
              <OutputRow
                label="Tick Risk"
                value={`${fmtNum(result.tickRisk, 2)} ticks`}
              />
            </div>

            {/* Per-contract scaling */}
            <div className="pt-1">
              <OutputRow
                label={`$ / Tick (×${numContracts})`}
                value={fmtDollar(result.dollarPerTickAllContracts)}
                dim={result.dollarPerTickAllContracts === 0}
              />
              <OutputRow
                label={`$ / Point (×${numContracts})`}
                value={
                  result.dollarPerPointAllContracts !== null
                    ? fmtDollar(result.dollarPerPointAllContracts)
                    : '—'
                }
                dim={result.dollarPerPointAllContracts === null}
              />
            </div>

            {/* Target section */}
            {result.takeProfitDollars !== null && (
              <div className="mt-3 pt-3 border-t border-[#1F1F1F] space-y-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] uppercase tracking-wider text-[#666] font-bold">Target</span>
                </div>
                <OutputRow
                  label="Take-Profit $"
                  value={fmtDollar(result.takeProfitDollars)}
                  highlight
                />
                <OutputRow
                  label="R-Multiple"
                  value={result.rMultiple !== null ? `${result.rMultiple}R` : '—'}
                />
                <OutputRow
                  label="Target Ticks"
                  value={`${fmtNum(result.takeProfitTicks ?? 0, 2)} ticks`}
                  dim
                />
                <OutputRow
                  label="Target Points"
                  value={fmtNum(result.takeProfitPoints ?? 0, 4)}
                  dim
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Disclaimer strip */}
      <p className="text-[#444] text-[10px] text-center leading-relaxed pb-2">
        Outputs derived from contract constants only. Does not include slippage, commission, or fees.
        Verify contract specs with your exchange before trading.
      </p>
    </div>
  );
}
