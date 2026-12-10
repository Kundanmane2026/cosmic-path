// Everything the visitor saves lives here, in this browser only.
import { useSyncExternalStore } from "react";

const KEY = "cosmic-path:v1";
const EMPTY = { lang: null, done: {}, quizzes: {}, birth: null, notes: {} };

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return EMPTY;
    const obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
    return { lang: saved.lang ?? null, done: obj(saved.done), quizzes: obj(saved.quizzes), birth: saved.birth ?? null, notes: obj(saved.notes) };
  } catch {
    return EMPTY;
  }
}

let state = load();
const listeners = new Set();

function set(change) {
  state = { ...state, ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be full or blocked; the app still works for this visit.
  }
  listeners.forEach((fn) => fn());
}

// Keep two open tabs in step.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY && event.key !== null) return;
    state = load();
    listeners.forEach((fn) => fn());
  });
}

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export const useStore = () => useSyncExternalStore(subscribe, () => state);

export const actions = {
  setLang: (lang) => set({ lang }),
  setLessonDone(slug, isDone) {
    const done = { ...state.done };
    if (isDone) done[slug] = Date.now();
    else delete done[slug];
    set({ done });
  },
  passQuiz: (id, score) => set({ quizzes: { ...state.quizzes, [id]: { score, at: Date.now() } } }),
  saveBirth: (birth) => set({ birth }),
  saveNote: (id, text) => set({ notes: { ...state.notes, [id]: text } }),
  clearAll() {
    const { lang } = state;
    state = { ...EMPTY, lang };
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* nothing saved */
    }
    listeners.forEach((fn) => fn());
  },
};
