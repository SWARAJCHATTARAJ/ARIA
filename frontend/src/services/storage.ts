import { CollectionEntry, HistoryEntry, Message } from '../types';

const HISTORY_KEY = 'aria-history-v1';
const COLLECTION_KEY = 'aria-collections-v1';
const SNAPSHOT_KEY = 'aria-snapshots-v1';
const ACTIVE_THREAD_KEY = 'aria-active-thread-v1';
const MAX_SNAPSHOTS = 30;

// ------------------------------------------------------------ snapshots
// Full answers (question + report + citations + telemetry) keyed by query, so History
// and Collections reopen instantly and offline instead of re-running the pipeline.
interface Snapshot {
  query: string;
  messages: Message[];
  timestamp: number;
  pinned?: boolean; // saved to Collections: never evicted
}

const normalizeQuery = (q: string) => q.trim().toLowerCase();

function sanitizeMessages(messages: Message[]): Message[] {
  return messages
    .filter((m) => m.role === 'user' || (m.content && !m.error))
    .map((m) => ({ ...m, isStreaming: false, queuePosition: null }));
}

function readSnapshots(): Snapshot[] {
  return readList<Snapshot>(SNAPSHOT_KEY);
}

function writeSnapshots(items: Snapshot[]): void {
  // Keep pinned ones, then newest unpinned, and shed the oldest unpinned on quota errors.
  const pinned = items.filter((s) => s.pinned);
  let unpinned = items.filter((s) => !s.pinned).slice(0, MAX_SNAPSHOTS);
  for (;;) {
    try {
      localStorage.setItem(SNAPSHOT_KEY, JSON.stringify([...pinned, ...unpinned]));
      return;
    } catch {
      if (unpinned.length === 0) return;
      unpinned = unpinned.slice(0, -1);
    }
  }
}

export function saveSnapshot(query: string, messages: Message[], pinned?: boolean): void {
  const clean = sanitizeMessages(messages);
  if (!query.trim() || !clean.some((m) => m.role === 'aria')) return;
  const key = normalizeQuery(query);
  const existing = readSnapshots();
  const prev = existing.find((s) => normalizeQuery(s.query) === key);
  const next: Snapshot = { query, messages: clean, timestamp: Date.now(), pinned: pinned ?? prev?.pinned };
  writeSnapshots([next, ...existing.filter((s) => normalizeQuery(s.query) !== key)]);
}

export function getSnapshot(query: string): Message[] | null {
  const key = normalizeQuery(query);
  return readSnapshots().find((s) => normalizeQuery(s.query) === key)?.messages ?? null;
}

export function hasSnapshot(query: string): boolean {
  return getSnapshot(query) !== null;
}

function setSnapshotPinned(query: string, pinned: boolean): void {
  const key = normalizeQuery(query);
  writeSnapshots(readSnapshots().map((s) => (normalizeQuery(s.query) === key ? { ...s, pinned } : s)));
}

// -------------------------------------------------------- active thread
// The open thread survives tab switches, reloads and app restarts.
export function saveActiveThread(messages: Message[]): void {
  try {
    const clean = sanitizeMessages(messages);
    if (clean.length === 0) localStorage.removeItem(ACTIVE_THREAD_KEY);
    else localStorage.setItem(ACTIVE_THREAD_KEY, JSON.stringify(clean));
  } catch {
    // Storage full / disabled: the thread simply isn't restored
  }
}

export function loadActiveThread(): Message[] {
  const list = sanitizeMessages(readList<Message>(ACTIVE_THREAD_KEY));
  // Drop a trailing unanswered question (its stream was interrupted)
  while (list.length > 0 && list[list.length - 1].role === 'user') list.pop();
  return list;
}

export function clearActiveThread(): void {
  try {
    localStorage.removeItem(ACTIVE_THREAD_KEY);
  } catch {
    // ignore
  }
}

function readList<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList<T>(key: string, items: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items.slice(0, 100)));
  } catch {
    // Storage may be full / disabled; quietly ignore
  }
}

// ------------------------------------------------------------- history
export function getHistory(): HistoryEntry[] {
  return readList<HistoryEntry>(HISTORY_KEY);
}

export function addHistoryEntry(entry: Omit<HistoryEntry, 'id' | 'timestamp'>): HistoryEntry {
  const newEntry: HistoryEntry = {
    ...entry,
    id: `h-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: Date.now(),
  };
  const history = [newEntry, ...getHistory().filter((h) => h.query !== entry.query)];
  writeList(HISTORY_KEY, history);
  return newEntry;
}

export function deleteHistoryEntry(id: string): void {
  const removed = getHistory().find((h) => h.id === id);
  writeList(HISTORY_KEY, getHistory().filter((h) => h.id !== id));
  if (removed) {
    const key = normalizeQuery(removed.query);
    writeSnapshots(readSnapshots().filter((s) => s.pinned || normalizeQuery(s.query) !== key));
  }
}

export function clearHistory(): void {
  writeList(HISTORY_KEY, []);
  writeSnapshots(readSnapshots().filter((s) => s.pinned));
}

// ---------------------------------------------------------- collections
export function getCollections(): CollectionEntry[] {
  return readList<CollectionEntry>(COLLECTION_KEY);
}

export function addToCollection(entry: Omit<CollectionEntry, 'id' | 'timestamp'>): boolean {
  const collections = getCollections();
  if (collections.some((c) => c.query === entry.query)) return false;
  const newEntry: CollectionEntry = {
    ...entry,
    id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    timestamp: Date.now(),
  };
  writeList(COLLECTION_KEY, [newEntry, ...collections]);
  setSnapshotPinned(entry.query, true);
  return true;
}

export function removeFromCollection(id: string): void {
  const removed = getCollections().find((c) => c.id === id);
  writeList(COLLECTION_KEY, getCollections().filter((c) => c.id !== id));
  if (removed) setSnapshotPinned(removed.query, false);
}

export function clearCollections(): void {
  getCollections().forEach((c) => setSnapshotPinned(c.query, false));
  writeList(COLLECTION_KEY, []);
}

export function isInCollection(query: string): boolean {
  return getCollections().some((c) => c.query === query);
}
