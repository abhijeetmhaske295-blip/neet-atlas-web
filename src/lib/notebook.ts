export interface SavedEntry {
  bookmark: boolean;
  mistake: boolean;
  reviewed: boolean;
  note: string;
  updatedAt: number;
}

export type NotebookMap = Record<string, SavedEntry>;

const KEY = "neet_atlas_notebook_v1";

export function loadNotebook(): NotebookMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as NotebookMap) : {};
  } catch {
    return {};
  }
}

export function saveNotebook(map: NotebookMap): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(map));
  } catch {
    // ignore quota/private mode errors
  }
}

export function upsertEntry(
  questionId: string,
  patch: Partial<SavedEntry>
): NotebookMap {
  const current = loadNotebook();
  const existing: SavedEntry = current[questionId] ?? {
    bookmark: false,
    mistake: false,
    reviewed: false,
    note: "",
    updatedAt: Date.now(),
  };
  const updated: SavedEntry = {
    ...existing,
    ...patch,
    updatedAt: Date.now(),
  };
  const next = { ...current };
  if (!updated.bookmark && !updated.mistake && !updated.note.trim()) {
    delete next[questionId];
  } else {
    next[questionId] = updated;
  }
  saveNotebook(next);
  return next;
}
