import { useCallback, useSyncExternalStore } from "react";
import { zhCN as zhCNCore } from "@/lib/i18n/zh-cn";
import { zhCN as zhCNPages } from "@/lib/i18n/zh-cn-pages";
import { zhCN as zhCNResources } from "@/lib/i18n/zh-cn-resources";
import { zhCN as zhCNComponents } from "@/lib/i18n/zh-cn-components";
import { zhCN as zhCNConfig } from "@/lib/i18n/zh-cn-config";
import { zhCN as zhCNEnums } from "@/lib/i18n/zh-cn-enums";

export type Language = "en" | "zh-CN";

const zhCN: Record<string, string> = {
  ...zhCNCore,
  ...zhCNPages,
  ...zhCNResources,
  ...zhCNComponents,
  ...zhCNConfig,
  ...zhCNEnums,
};

/** localStorage key holding the chosen UI language. */
const STORAGE_KEY = "komodo.language";

const SUPPORTED: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "zh-CN", label: "简体中文" },
];

export const LANGUAGES = SUPPORTED;

function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "zh-CN";
}

function readInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // storage unavailable (private mode, node tests)
  }
  try {
    const browser = navigator.language || navigator.languages?.[0] || "";
    if (browser.toLowerCase().startsWith("zh")) return "zh-CN";
  } catch {
    // no navigator
  }
  return "en";
}

let currentLanguage: Language = readInitialLanguage();
const listeners = new Set<() => void>();

function applyDocumentLanguage(language: Language) {
  try {
    document.documentElement.lang = language;
  } catch {
    // no document
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function getLanguage(): Language {
  return currentLanguage;
}

export function setLanguage(language: Language) {
  if (!isLanguage(language) || language === currentLanguage) {
    applyDocumentLanguage(language);
    return;
  }
  currentLanguage = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // storage unavailable
  }
  applyDocumentLanguage(language);
  notify();
}

/** Keeps tabs in sync when the language changes in another tab. */
export function initI18n() {
  applyDocumentLanguage(currentLanguage);
  try {
    window.addEventListener("storage", (event) => {
      if (event.key !== STORAGE_KEY) return;
      const next = isLanguage(event.newValue)
        ? event.newValue
        : readInitialLanguage();
      if (next !== currentLanguage) {
        currentLanguage = next;
        applyDocumentLanguage(next);
        notify();
      }
    });
  } catch {
    // no window
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

type Vars = Record<string, string | number>;

/**
 * Translate an English source string to the current UI language.
 *
 * Use `translate` from non-React code (notifications, hooks helpers) and
 * `useT()` inside components so they re-render on a language change.
 */
export function translate(key: string, vars?: Vars): string {
  if (currentLanguage === "en") return format(key, vars);
  const template = zhCN[key] ?? key;
  return format(template, vars);
}

function format(template: string, vars?: Vars): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    vars[name] !== undefined ? String(vars[name]) : match,
  );
}

/** The translation function, re-rendering the component when language changes. */
export function useT() {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getLanguage,
  );
  return useCallback(
    (key: string, vars?: Vars) => {
      // `language` is read through `translate` but naming it here keeps the
      // callback identity tied to the active language.
      void language;
      return translate(key, vars);
    },
    [language],
  );
}

export function useI18n() {
  const language = useSyncExternalStore(
    subscribe,
    getLanguage,
    getLanguage,
  );
  return { language, setLanguage, t: translate };
}

/** Resource type names in the current language, singular / plural. */
export function resourceTypeLabel(type: string, plural = false): string {
  const key = plural ? `${type}s` : type;
  return translate(key);
}
