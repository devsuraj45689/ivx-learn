export type Theme = "dark" | "light";

export const THEME_KEY = "ivx-theme";
export const THEME_DOCK_KEY = "ivx-theme-dock";
export const THEME_EVENT = "ivx-theme-change";
export const THEME_DOCK_EVENT = "ivx-theme-dock";

export const themes = [
  {
    id: "dark" as const,
    label: "Dark",
    swatch: "#0b0c0e",
  },
  {
    id: "light" as const,
    label: "Light",
    swatch: "#f4f1ea",
  },
];

export function isTheme(value: string | null): value is Theme {
  return value === "dark" || value === "light";
}

export function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (isTheme(stored)) return stored;
  } catch {
    /* private mode */
  }
  return "dark";
}

export function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function readDockOpen(): boolean {
  try {
    return localStorage.getItem(THEME_DOCK_KEY) !== "collapsed";
  } catch {
    return true;
  }
}

export function setDockOpen(open: boolean) {
  try {
    localStorage.setItem(THEME_DOCK_KEY, open ? "open" : "collapsed");
  } catch {
    /* private mode */
  }
  window.dispatchEvent(new Event(THEME_DOCK_EVENT));
}

export function subscribeDock(onStoreChange: () => void) {
  window.addEventListener(THEME_DOCK_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(THEME_DOCK_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}
