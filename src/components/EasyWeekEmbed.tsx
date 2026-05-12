"use client";

import { useEffect, useRef } from "react";

const WIDGET_SCRIPT = "https://booking.easyweek.com.ua/widget.js";
const BOOKING_URL = "https://booking.easyweek.com.ua/wecut";

/** Селектор кліків: збігається з `data-booking-open` / `#hero-booking-trigger` у Hero */
const TRIGGER_SELECTOR = "[data-booking-open], #hero-booking-trigger";

type EasyWeekInstance = {
  destroy: (removeDom?: boolean) => void;
};

declare global {
  interface Window {
    EasyWeekWidget?: new (options: Record<string, unknown>) => EasyWeekInstance;
  }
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

  return null;
}
