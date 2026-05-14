"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";

export type SiteLanguage = "en" | "ua";

type LanguageContextValue = {
  lang: SiteLanguage;
  setLang: (lang: SiteLanguage) => void;
  toggleLang: () => void;
};

const STORAGE_KEY = "wecut:lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): SiteLanguage | null {
  try {
    const persisted = window.localStorage.getItem(STORAGE_KEY);
    if (persisted === "en" || persisted === "ua") return persisted;
  } catch {
    /* приватний режим / блокування сховища */
  }
  return null;
}

function readUrlLang(): SiteLanguage | null {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q === "en" || q === "ua") return q;
  } catch {
    /* ignore */
  }
  return null;
}

function persistLang(lang: SiteLanguage) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    const qs = url.searchParams.toString();
    const next = `${url.pathname}${qs ? `?${qs}` : ""}${url.hash}`;
    window.history.replaceState(null, "", next);
  } catch {
    /* ignore */
  }
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useSiteLanguage must be used within LanguageProvider");
  }
  return context;
}

/** Після soft navigation Next.js `?lang=` оновлюється, а провайдер лишався зі старим станом. */
function LangQuerySync() {
  const { lang, setLang } = useSiteLanguage();
  const searchParams = useSearchParams();
  const q = searchParams.get("lang");

  useEffect(() => {
    if (q === "en" || q === "ua") {
      if (lang !== q) setLang(q);
    }
  }, [q, lang, setLang]);

  return null;
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SiteLanguage>("ua");
  const userChangedLang = useRef(false);

  const setLang = useCallback((next: SiteLanguage) => {
    userChangedLang.current = true;
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    userChangedLang.current = true;
    setLangState((prev) => (prev === "en" ? "ua" : "en"));
  }, []);

  useEffect(() => {
    const fromUrl = readUrlLang();
    const fromStorage = readStoredLang();
    const resolved = fromUrl ?? fromStorage;
    if (resolved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- гідрація мови з URL / localStorage після mount
      setLangState(resolved);
      persistLang(resolved);
    }
  }, []);

  useEffect(() => {
    if (!userChangedLang.current) return;
    persistLang(lang);
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      <Suspense fallback={null}>
        <LangQuerySync />
      </Suspense>
      {children}
    </LanguageContext.Provider>
  );
}
