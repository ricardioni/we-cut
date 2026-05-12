"use client";

import { useEffect, useState } from "react";
import styles from "./site.module.css";

export default function BookingWidget() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("[data-booking-open]") || t?.closest("#hero-booking-trigger")) {
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!open) return null;

  return (
    <div className={styles.bookingOverlay} role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <div className={styles.bookingPanel}>
        <h2 id="booking-title" className={styles.bookingTitle}>
          On-line запис
        </h2>
        <p className={styles.bookingHint}>Незабаром тут буде форма бронювання.</p>
        <button type="button" className={styles.bookingClose} onClick={() => setOpen(false)}>
          Закрити
        </button>
      </div>
    </div>
  );
}
