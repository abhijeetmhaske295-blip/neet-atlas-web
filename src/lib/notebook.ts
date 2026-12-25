"use client";

import { useSyncExternalStore } from "react";

export interface SavedEntry {
  bookmark: boolean;
  mistake: boolean;
  reviewed: boolean;
  note: string;
  updatedAt: number;
}

export type NotebookMap = Record<string, SavedEntry>;

const KEY = "neet_atlas_notebook_v1";
const EVENT = "neet-notebook-change";
const EMPTY: NotebookMap = {};

let cachedRaw: string | null = null;
let cachedParsed: NotebookMap = EMPTY;

export function loadNotebook(): NotebookMap {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as NotebookMap) : EMPTY;
    return cachedParsed;
  } catch {
    return EMPTY;
  }
}

export function saveNotebook(map: NotebookMap): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(map);
    window.localStorage.setItem(KEY, raw);
    cachedRaw = raw;
    cachedParsed = map;
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // ignore quota errors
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
  const updated: SavedEntry = { ...existing, ...patch, updatedAt: Date.now() };
  const next = { ...current };
  if (!updated.bookmark && !updated.mistake && !updated.note.trim()) {
    delete next[questionId];
  } else {
    next[questionId] = updated;
  }
  saveNotebook(next);
  return next;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useNotebook(): NotebookMap {
  return useSyncExternalStore(subscribe, loadNotebook, () => EMPTY);
}
