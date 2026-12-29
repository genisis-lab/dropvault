import { readPreference, writePreference } from "./storage";

// Persisted UI preferences (sort key + view mode) so a user's choices survive reloads.
export type SortKey = "newest" | "name" | "size" | "expiring";
export type ViewMode = "grid" | "list";

const SORT_KEY = "dropvault-sort";
const VIEW_KEY = "dropvault-view";
const SORTS: SortKey[] = ["newest", "name", "size", "expiring"];

export function readSort(): SortKey {
  const v = readPreference(SORT_KEY) as SortKey | null;
  return v && SORTS.includes(v) ? v : "newest";
}
export function writeSort(v: SortKey) {
  writePreference(SORT_KEY, v);
}
export function hasStoredView(): boolean {
  const stored = readPreference(VIEW_KEY);
  return stored === "list" || stored === "grid";
}
export function readView(fallback: ViewMode = "grid"): ViewMode {
  const stored = readPreference(VIEW_KEY);
  return stored === "list" || stored === "grid" ? stored : fallback;
}
export function writeView(v: ViewMode) {
  writePreference(VIEW_KEY, v);
}
