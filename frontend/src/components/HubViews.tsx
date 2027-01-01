import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  FolderGit2,
  BookOpen,
  Trash2,
  X,
  RefreshCw,
  Database,
  Search,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { API_BASE_URL } from '../services/config';
import { toPlainPreview } from '../utils/text';
import { useAuth } from '../context/AuthContext';
import { OkfGraphData } from '../types';
import {
  getHistory,
  deleteHistoryEntry,
  clearHistory,
  getCollections,
  removeFromCollection,
  hasSnapshot,
} from '../services/storage';

function HubShell({
  icon,
  title,
  subtitle,
  toolbar,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 overflow-y-auto hud-scroll bg-canvas text-fg select-text">
      <div className="max-w-4xl mx-auto w-full p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-line">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[6px] bg-surface border border-line flex items-center justify-center text-accent">
              {icon}
            </div>
            <div>
              <h1 className="text-[22px] font-semibold text-fg tracking-[-0.02em]">{title}</h1>
              <p className="text-[12.5px] text-fg-secondary mt-0.5">{subtitle}</p>
            </div>
          </div>
          {toolbar && <div>{toolbar}</div>}
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-3 text-fg-secondary">
      <div className="w-10 h-10 rounded-[6px] border border-line bg-surface flex items-center justify-center text-fg-secondary">
        {icon}
      </div>
      <p className="text-[14px]">{text}</p>
    </div>
  );
}

// =====================================================================
// Shared helpers for History / Collections
// =====================================================================
type OpenQuery = (query: string, fresh?: boolean) => void;

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const min = Math.round(diff / 60000);
  if (min < 1) return 'just now';
  if (min < 60) return `${min} min ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr} h ago`;
  const day = Math.round(hr / 24);
  if (day < 7) return `${day} d ago`;
  return new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

function dayGroup(ts: number): string {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const t = startOfToday.getTime();
  if (ts >= t) return 'Today';
  if (ts >= t - 86400000) return 'Yesterday';
  if (ts >= t - 6 * 86400000) return 'Previous 7 days';
  return 'Earlier';
}

function SearchField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative flex items-center mb-5">
      <Search size={14} className="absolute left-3 text-fg-muted pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-3 rounded-[6px] bg-surface border border-line focus:border-accent/60 text-[13px] text-fg placeholder-fg-muted outline-none transition-ui"
      />
    </label>
  );
}

function ConfirmClearButton({ label, onConfirm }: { label: string; onConfirm: () => void }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const t = window.setTimeout(() => setArmed(false), 3000);
    return () => window.clearTimeout(t);
  }, [armed]);
  return (
    <button
      onClick={() => (armed ? (onConfirm(), setArmed(false)) : setArmed(true))}
      className={`text-[12px] flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border active:scale-[0.98] transition-ui ${
        armed ? 'border-red-500/40 text-red-400 bg-red-500/10' : 'border-line text-fg-secondary hover:text-red-400 hover:border-red-500/30'
      }`}
    >
      <Trash2 size={12} /> {armed ? 'Click again to confirm' : label}
    </button>
  );
}

// =====================================================================
// HISTORY: saved local threads (localStorage)
// =====================================================================
export function HistoryView({ onOpenQuery }: { onOpenQuery?: OpenQuery }) {
  const [entries, setEntries] = useState(() => getHistory());
  const [filter, setFilter] = useState('');

  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const visible = q
      ? entries.filter((h) => h.query.toLowerCase().includes(q) || h.snippet?.toLowerCase().includes(q))
      : entries;
    const out: Array<{ label: string; items: typeof entries }> = [];
    for (const h of visible) {
      const label = dayGroup(h.timestamp);
      const g = out.find((x) => x.label === label);
      if (g) g.items.push(h);
      else out.push({ label, items: [h] });
    }
    return out;
  }, [entries, filter]);

  return (
    <HubShell
      icon={<Clock size={18} />}
      title="History"
      subtitle={`${entries.length} research thread${entries.length === 1 ? '' : 's'} · stored on this device`}
      toolbar={
        entries.length > 0 ? (
          <ConfirmClearButton
            label="Clear all"
            onConfirm={() => {
              clearHistory();
              setEntries([]);
            }}
          />
        ) : undefined
      }
    >
      {entries.length === 0 ? (
        <EmptyState
          icon={<Clock size={18} />}
          text="No research yet. Every completed report is saved here, and can be reopened instantly, even offline."
        />
      ) : (
        <>
          <SearchField value={filter} onChange={setFilter} placeholder="Search your research…" />
          {groups.length === 0 && <p className="text-[13px] text-fg-secondary py-10 text-center">No matches for “{filter}”.</p>}
          <div className="space-y-7">
            {groups.map((g) => (
              <section key={g.label}>
                <h2 className="text-[11px] font-medium uppercase tracking-[0.06em] text-fg-muted mb-2">{g.label}</h2>
                <div className="rounded-[8px] border border-line divide-y divide-line overflow-hidden bg-surface">
                  {g.items.map((h) => {
                    const saved = hasSnapshot(h.query);
                    return (
                      <div key={h.id} className="group flex items-start gap-4 px-4 py-3.5 hover:bg-fg/[0.025] transition-ui">
                        <button
                          type="button"
                          onClick={() => onOpenQuery?.(h.query, false)}
                          className="flex-1 min-w-0 text-left"
                          title={saved ? 'Open saved report' : 'Run this research again'}
                        >
                          <p className="text-[14px] text-fg font-medium truncate">{h.query}</p>
                          {h.snippet && <p className="text-[12.5px] text-fg-secondary mt-1 line-clamp-2 leading-relaxed">{toPlainPreview(h.snippet)}</p>}
                          <div className="flex items-center gap-3 mt-2 text-[11.5px] text-fg-muted">
                            <span className="tabular-nums" title={new Date(h.timestamp).toLocaleString()}>
                              {relativeTime(h.timestamp)}
                            </span>
                            {typeof h.confidence === 'number' && h.confidence > 0 && (
                              <span className="tabular-nums">{Math.round(h.confidence * 100)}% verified</span>
                            )}
                            {saved && (
                              <span className="inline-flex items-center gap-1 text-accent">
                                <CheckCircle2 size={11} /> Available offline
                              </span>
                            )}
                          </div>
                        </button>
                        <div className="flex items-center gap-1 shrink-0 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100 transition-ui">
                          {onOpenQuery && saved && (
                            <button
                              onClick={() => onOpenQuery(h.query, true)}
                              className="p-1.5 text-fg-secondary hover:text-fg rounded-[6px] hover:bg-elevated active:scale-[0.96] transition-ui"
                              title="Re-run with the latest sources"
                              aria-label="Re-run research"
                            >
                              <RefreshCw size={14} />
                            </button>
                          )}
                          <button
                            onClick={() => {
                              deleteHistoryEntry(h.id);
                              setEntries(getHistory());
                            }}
                            className="p-1.5 text-fg-secondary hover:text-red-400 rounded-[6px] hover:bg-elevated active:scale-[0.96] transition-ui"
                            title="Delete entry"
                            aria-label="Delete entry"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </HubShell>
  );
}

// =====================================================================
// COLLECTIONS: bookmarked reports (localStorage)
// =====================================================================
export function CollectionsView({ onOpenQuery }: { onOpenQuery?: OpenQuery }) {
  const [entries, setEntries] = useState(() => getCollections());
  const [filter, setFilter] = useState('');

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return q ? entries.filter((c) => c.query.toLowerCase().includes(q) || c.content.toLowerCase().includes(q)) : entries;
  }, [entries, filter]);

  return (
    <HubShell
      icon={<FolderGit2 size={18} />}
      title="Collections"
      subtitle={`${entries.length} saved report${entries.length === 1 ? '' : 's'} · kept offline on this device`}
    >
      {entries.length === 0 ? (
        <EmptyState
          icon={<FolderGit2 size={18} />}
          text="Nothing saved yet. Use Save under any finished report to keep the full report, sources included."
        />
      ) : (
        <>
          {entries.length > 4 && <SearchField value={filter} onChange={setFilter} placeholder="Search saved reports…" />}
          <div className="grid gap-3 sm:grid-cols-2">
            {visible.map((c, i) => (
              <article
                key={c.id}
                style={{ '--stagger-i': i } as React.CSSProperties}
                className="stagger-card group flex flex-col p-4 bg-surface border border-line hover:border-line-strong rounded-[8px] transition-ui"
              >
                <button type="button" onClick={() => onOpenQuery?.(c.query, false)} className="flex-1 text-left min-w-0">
                  <h3 className="font-serif text-[15.5px] leading-snug font-semibold text-fg line-clamp-2">{c.query}</h3>
                  <p className="text-[12.5px] text-fg-secondary mt-2 line-clamp-3 leading-relaxed">{c.content}</p>
                </button>
                <div className="flex items-center justify-between gap-3 mt-4 pt-3 border-t border-line text-[11.5px] text-fg-muted">
                  <span className="tabular-nums">
                    {relativeTime(c.timestamp)}
                    {typeof c.confidence === 'number' && ` · ${Math.round(c.confidence * 100)}% verified`}
                  </span>
                  <div className="flex items-center gap-1">
                    {onOpenQuery && (
                      <button
                        onClick={() => onOpenQuery(c.query, false)}
                        className="px-2 py-1 text-[12px] text-accent hover:bg-accent/10 rounded-[5px] transition-ui"
                      >
                        Open
                      </button>
                    )}
                    <button
                      onClick={() => {
                        removeFromCollection(c.id);
                        setEntries(getCollections());
                      }}
                      className="p-1.5 text-fg-secondary hover:text-red-400 rounded-[6px] hover:bg-elevated active:scale-[0.96] transition-ui"
                      title="Remove from collections"
                      aria-label="Remove from collections"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </HubShell>
  );
}

// =====================================================================
// OKF SPACE: interactive /api/okf/graph explorer
// =====================================================================
export function OkfSpaceView() {
  const { accessToken } = useAuth();
  const [graph, setGraph] = useState<OkfGraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    const headers: Record<string, string> = {};
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    fetch(`${API_BASE_URL}/api/okf/graph`, { headers })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((json: OkfGraphData) => {
        if (mounted) setGraph(json);
      })
      .catch((e) => {
        if (mounted) setError(e.message || 'Failed to load OKF graph');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [reloadKey, accessToken]);

  const nodes = useMemo(() => {
    if (!graph) return [];
    const f = filter.trim().toLowerCase();
    if (!f) return graph.nodes;
    return graph.nodes.filter(
      (n) =>
        n.title.toLowerCase().includes(f) ||
        n.snippet_preview.toLowerCase().includes(f) ||
        (n.topic || []).some((t) => String(t).toLowerCase().includes(f))
    );
  }, [graph, filter]);

  const connected = useMemo(() => {
    if (!graph?.edges.length) return new Map<string, string[]>();
    const m = new Map<string, string[]>();
    graph.edges.forEach((e) => {
      if (!m.has(e.source)) m.set(e.source, []);
      if (!m.has(e.target)) m.set(e.target, []);
      m.get(e.source)!.push(e.target);
      m.get(e.target)!.push(e.source);
    });
    return m;
  }, [graph]);

  const selected = graph?.nodes.find((n) => n.id === selectedId) || null;

  const confidenceBadge = (conf: string) => {
    const isVerified = conf === 'verified';
    return (
      <span
        className={`text-[9px] px-1.5 py-0.5 rounded-[3px] border flex items-center gap-1 ${
          isVerified
            ? 'text-accent border-accent/40 bg-accent/10'
            : 'text-[#F59E0B] border-[#F59E0B]/40 bg-[#F59E0B]/10'
        }`}
      >
        {isVerified ? <CheckCircle2 size={9} /> : <AlertTriangle size={9} />}
        {conf.toUpperCase()}
      </span>
    );
  };

  return (
    <HubShell
      icon={<BookOpen size={18} />}
      title="OKF Space"
      subtitle={
        graph
          ? `${graph.total_nodes} knowledge nodes · ${graph.total_edges} related links`
          : 'Open Knowledge Framework ontology'
      }
      toolbar={
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 border border-line bg-surface rounded-[6px] px-2.5 py-1">
            <Search size={12} className="text-fg-muted" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter nodes..."
              className="bg-transparent outline-none text-[12px] text-fg placeholder-fg-muted w-32"
            />
          </div>
          <button
            onClick={() => setReloadKey((k) => k + 1)}
            className="p-1.5 border border-line bg-surface hover:bg-elevated rounded-[6px] text-fg-secondary hover:text-fg active:scale-[0.98] transition-ui cursor-pointer"
            title="Reload graph"
          >
            <RefreshCw size={13} />
          </button>
        </div>
      }
    >
      {loading ? (
        <EmptyState icon={<RefreshCw size={18} />} text="Loading OKF knowledge graph..." />
      ) : error ? (
        <EmptyState icon={<AlertTriangle size={18} />} text={`OKF graph unavailable: ${error}`} />
      ) : !graph || graph.nodes.length === 0 ? (
        <EmptyState
          icon={<Database size={18} />}
          text="The OKF data directory is empty. Ingest notes to populate the graph."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="space-y-2">
            {nodes.map((n) => {
              const degrees = connected.get(n.id)?.length ?? 0;
              const isSelected = selectedId === n.id;
              return (
                <button
                  key={n.id}
                  onClick={() => setSelectedId(isSelected ? null : n.id)}
                  className={`w-full text-left p-3.5 border rounded-[8px] transition-ui active:scale-[0.99] cursor-pointer ${
                    isSelected
                      ? 'border-accent bg-surface'
                      : 'border-line hover:border-line-strong bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[13px] font-medium text-fg truncate">{n.title}</span>
                    {confidenceBadge(n.confidence || 'verified')}
                  </div>
                  <p className="text-[12px] text-fg-secondary line-clamp-2 leading-relaxed">
                    {n.snippet_preview}
                  </p>
                  <div className="flex items-center gap-3 mt-2 text-[10px] text-fg-muted">
                    <span className="flex items-center gap-1">
                      <BookOpen size={10} /> type: {n.type || 'note'}
                    </span>
                    <span className="tabular-nums">links: {degrees}</span>
                  </div>
                </button>
              );
            })}
            {nodes.length === 0 && (
              <EmptyState icon={<Search size={18} />} text={`No nodes match "${filter}".`} />
            )}
          </div>

          {/* Selected node detail panel */}
          <div className="lg:sticky lg:top-4 h-fit">
            {selected ? (
              <div className="p-4 bg-surface border border-accent/40 rounded-[8px] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[13px] font-semibold text-fg uppercase tracking-wide truncate">
                    {selected.title}
                  </h3>
                  <button
                    onClick={() => setSelectedId(null)}
                    className="text-fg-secondary hover:text-fg p-1 active:scale-[0.98]"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {confidenceBadge(selected.confidence || 'verified')}
                  <span className="text-[10px] text-fg-muted">
                    updated {selected.updated || '2026'}
                  </span>
                </div>
                {(selected.topic || []).length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {selected.topic.map((t, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-1.5 py-0.5 bg-canvas border border-line text-accent rounded-[3px]"
                      >
                        {String(t)}
                      </span>
                    ))}
                  </div>
                )}
                {(connected.get(selected.id) || []).length > 0 && (
                  <div className="pt-2 border-t border-line">
                    <p className="text-[10px] text-fg-muted uppercase tracking-[0.06em] mb-1.5">
                      Related Notes
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {connected.get(selected.id)!.map((rid) => {
                        const rn = graph!.nodes.find((n) => n.id === rid);
                        return (
                          <button
                            key={rid}
                            onClick={() => setSelectedId(rid)}
                            className="text-[10px] px-2 py-0.5 bg-canvas border border-line text-fg hover:border-accent/50 active:scale-[0.98] transition-ui rounded-[3px]"
                          >
                            {rn?.title || rid}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                <div className="text-[12px] text-fg leading-relaxed pt-2 border-t border-line max-h-80 overflow-y-auto hud-scroll whitespace-pre-wrap">
                  {selected.content}
                </div>
              </div>
            ) : (
              <div className="p-8 bg-surface border border-dashed border-line rounded-[8px] text-center">
                <p className="text-[12px] text-fg-muted">
                  Select a knowledge node to inspect its content and ontology connections.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </HubShell>
  );
}

export { default as SettingsView } from './SettingsView';
