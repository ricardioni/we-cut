"use client";

import { useEffect, useRef } from "react";

const WIDGET_SCRIPT = "https://booking.easyweek.com.ua/widget.js";
const BOOKING_URL = "https://booking.easyweek.com.ua/wecut";

/** Селектор кліків: збігається з `data-booking-open` / `#hero-booking-trigger` у Hero */
const TRIGGER_SELECTOR = "[data-booking-open], #hero-booking-trigger";

/** Маркер у history.state: «відкритий EasyWeek» — щоб history.back() з iframe не йшов зі сторінки сайту */
const EW_EMBED_HISTORY = { __easyweekEmbed: 1 } as const;

const EW_BODY_SCROLL_LOCK = "EWNoScroll";

type EasyWeekInstance = {
  destroy: (removeDom?: boolean) => void;
  hide: () => void;
};

declare global {
  interface Window {
    EasyWeekWidget?: new (options: Record<string, unknown>) => EasyWeekInstance;
  }
}

function isEwEmbedHistoryState(state: unknown): state is { __easyweekEmbed: number } {
  return typeof state === "object" && state !== null && "__easyweekEmbed" in state;
}

export default function EasyWeekEmbed() {
  const instanceRef = useRef<EasyWeekInstance | null>(null);

  useEffect(() => {
    let cancelled = false;

    const init = () => {
      if (cancelled || instanceRef.current) return;
      const Ctor = window.EasyWeekWidget;
      if (!Ctor) return;
      instanceRef.current = new Ctor({
        url: BOOKING_URL,
        trigger: TRIGGER_SELECTOR,
      });
    };

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SCRIPT}"]`);
    if (existing) {
      if (window.EasyWeekWidget) init();
      else existing.addEventListener("load", init, { once: true });
    } else {
      const script = document.createElement("script");
      script.src = WIDGET_SCRIPT;
      script.async = true;
      script.addEventListener("load", init, { once: true });
      document.body.appendChild(script);
    }

    return () => {
      cancelled = true;
      instanceRef.current?.destroy(true);
      instanceRef.current = null;
    };
  }, []);

  /** Якщо всередині віджета викликають parent.history.back(), знімаємо наш запис у стеку або закриваємо оверлей. */
  useEffect(() => {
    const onPopState = () => {
      if (document.body.classList.contains(EW_BODY_SCROLL_LOCK)) {
        instanceRef.current?.hide();
      }
    };
    window.addEventListener("popstate", onPopState);

    let lastLocked = document.body.classList.contains(EW_BODY_SCROLL_LOCK);

    const syncHistoryWithScrollLock = () => {
      const locked = document.body.classList.contains(EW_BODY_SCROLL_LOCK);
      if (locked && !lastLocked) {
        history.pushState(EW_EMBED_HISTORY, "", `${window.location.pathname}${window.location.search}${window.location.hash}`);
      }
      if (!locked && lastLocked && isEwEmbedHistoryState(history.state)) {
        history.back();
      }
      lastLocked = locked;
    };

    const mo = new MutationObserver(() => syncHistoryWithScrollLock());
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.removeEventListener("popstate", onPopState);
      mo.disconnect();
    };
  }, []);

  return null;
}
