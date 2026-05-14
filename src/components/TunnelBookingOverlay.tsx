"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { EASYWEEK_BOOKING_URL } from "@/constants/booking";
import styles from "./tunnelBooking.module.css";

/** Параметри як у EasyWeek `show()` перед завантаженням iframe */
export function tunnelBookingIframeSrc(): string {
  const u = new URL(EASYWEEK_BOOKING_URL);
  u.searchParams.set("ref", "embed_widget");
  u.searchParams.set("back_url", "iframe");
  u.searchParams.set("referrer", window.location.href);
  return u.toString();
}

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function TunnelBookingOverlay({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className={styles.root} role="dialog" aria-modal="true" aria-label="Online booking">
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="Close booking" />
      <div className={styles.panel}>
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Close">
          ×
        </button>
        <iframe
          title="EasyWeek booking"
          className={styles.frame}
          src={tunnelBookingIframeSrc()}
          referrerPolicy="origin"
          allow="camera; microphone; payment"
        />
      </div>
    </div>,
    document.body
  );
}
