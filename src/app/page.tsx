"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import BookingWidget from "@/components/BookingWidget";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { contact, locations } from "@/data/locations";
import styles from "@/components/site.module.css";

export default function HomePage() {
  const [isMapVisible, setIsMapVisible] = useState(false);

  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 16) {
        setIsMapVisible(true);
      } else if (event.deltaY < -16) {
        setIsMapVisible(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        setIsMapVisible(true);
      }
      if (event.key === "ArrowUp" || event.key === "PageUp") {
        setIsMapVisible(false);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const unit = locations.find((l) => l.slug === "lviv-district");
  const pech = locations.find((l) => l.slug === "kyiv-center");

  return (
    <div className={`${styles.page} ${styles.homePageLocked}`}>
      <main className={styles.homeMainViewport}>
        <section className={styles.homeHeroScene}>
          <Hero instagramUrl={contact.instagram} showHeaderBooking={false} />
        </section>
        <section className={`${styles.homeMapScene} ${isMapVisible ? styles.homeMapSceneVisible : ""}`} aria-hidden={!isMapVisible}>
          <Image
            src="/media/map.png"
            alt="Kyiv map"
            fill
            priority
            quality={100}
            unoptimized
            className={styles.homeMapImage}
            sizes="100vw"
          />
          {unit ? (
            <a
              href={unit.mapUrl}
              target="_blank"
              rel="noreferrer"
              className={`${styles.homeMapMarker} ${styles.homeMapMarkerUnit}`}
              aria-label="Open UnitCity in maps"
            >
              <Image src="/media/map-pin.svg" alt="" width={38} height={52} />
              <span className={styles.homeMapMarkerLabel}>U</span>
            </a>
          ) : null}
          {pech ? (
            <a
              href={pech.mapUrl}
              target="_blank"
              rel="noreferrer"
              className={`${styles.homeMapMarker} ${styles.homeMapMarkerPechersk}`}
              aria-label="Open Pechersk in maps"
            >
              <Image src="/media/map-pin.svg" alt="" width={38} height={52} />
              <span className={styles.homeMapMarkerLabel}>P</span>
            </a>
          ) : null}
        </section>
      </main>
      <a
        href={`tel:${contact.phone}`}
        className={`${styles.homeMapCallButton} ${isMapVisible ? styles.homeMapCallButtonVisible : ""}`}
        aria-label="Call WECUT"
      >
        <Image src="/media/hero-call-icon.png.png" alt="Call icon" width={44} height={44} />
      </a>
      <Footer className={styles.homeFixedFooter} />
      <BookingWidget />
    </div>
  );
}
