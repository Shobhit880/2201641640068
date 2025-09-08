export type Mapping = {
  code: string;
  longUrl: string;
  createdAt: number;
  expiresAt: number;
  clicks: number;
};

export type ClickEntry = { ts: number; source: string; location?: string; code: string };

const MAP_KEY = 'url_shortener:mappings';
const CLICK_KEY = 'url_shortener:clicks';

function parse<T>(raw: string | null, fallback: T): T {
  try { return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; }
}

export function loadMappings(): Mapping[] {
  if (typeof window === 'undefined') return [];
  return parse<Mapping[]>(localStorage.getItem(MAP_KEY), []);
}

export function saveMappings(items: Mapping[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MAP_KEY, JSON.stringify(items));
}

export function upsertMapping(m: Mapping) {
  const all = loadMappings();
  const idx = all.findIndex(x => x.code === m.code);
  if (idx >= 0) all[idx] = m; else all.push(m);
  saveMappings(all);
}

export function getMapping(code: string): Mapping | undefined {
  return loadMappings().find(m => m.code === code);
}

export function listMappings(): Mapping[] {
  return loadMappings().sort((a, b) => b.createdAt - a.createdAt);
}

export function loadClicks(): ClickEntry[] {
  if (typeof window === 'undefined') return [];
  return parse<ClickEntry[]>(localStorage.getItem(CLICK_KEY), []);
}

export function recordClick(entry: ClickEntry) {
  const all = loadClicks();
  all.push(entry);
  localStorage.setItem(CLICK_KEY, JSON.stringify(all));
}

export function listClicks(code?: string): ClickEntry[] {
  const all = loadClicks();
  return code ? all.filter(c => c.code === code).sort((a, b) => b.ts - a.ts) : all.sort((a, b) => b.ts - a.ts);
}
