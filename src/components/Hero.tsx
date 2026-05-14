"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSiteLanguage } from "@/components/LanguageProvider";
import { contact } from "@/data/locations";
import styles from "./site.module.css";

type Props = {
  instagramUrl?: string;
  compact?: boolean;
  activeNav?: "services" | "pechersk" | "unitcity";
  /** false on home: booking only via collage ribbon, not the top bar button */
  showHeaderBooking?: boolean;
};

/** Завжди явний `lang=`, інакше після кліку «ua» зникає query, а в localStorage лишається `en` — мова не змінюється. */
function buildLangHref(pathname: string, search: string, target: "ua" | "en"): string {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const p = new URLSearchParams(raw);
  p.set("lang", target);
  return `${pathname || "/"}?${p.toString()}`;
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

function navClass(active: boolean) {
  return active ? styles.heroActiveTab : styles.heroTopLink;
}

export default function Hero({ instagramUrl, compact = false, activeNav, showHeaderBooking = true }: Props) {
  const { lang } = useSiteLanguage();
  const pathname = usePathname() || "/";
  const [search, setSearch] = useState("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- синхронізація query для href ua/en після mount / зміни шляху
    setSearch(typeof window !== "undefined" ? window.location.search : "");
  }, [pathname]);

  const hrefUa = useMemo(() => buildLangHref(pathname, search, "ua"), [pathname, search]);
  const hrefEn = useMemo(() => buildLangHref(pathname, search, "en"), [pathname, search]);

  const ig = instagramUrl ?? contact.instagram;
  const headerBooking = showHeaderBooking;

  return (
    <section
      className={`${styles.hero} ${compact ? styles.heroCompact : ""} ${!compact && !headerBooking ? styles.heroHomeNoHeaderBooking : ""}`}
    >
      <div className={`${styles.container} ${compact ? styles.heroGridCompact : styles.heroGrid}`}>
        <div className={styles.heroTopRow}>
          <nav className={styles.heroDesktopNav}>
            <Link href="/services" className={navClass(activeNav === "services")}>
              {lang === "en" ? "Services" : "Послуги"}
            </Link>
            <Link href="/locations/kyiv-pechersk" className={navClass(activeNav === "pechersk")}>
              Pechersk
            </Link>
            <Link href="/locations/kyiv-unitcity" className={navClass(activeNav === "unitcity")}>
              UnitCity
            </Link>
          </nav>
          <div className={styles.heroMobileMenu}>
            <button type="button" aria-label="Open menu">
              ☰
            </button>
          </div>
          <Link href="/" className={`${styles.heroLogoWrap} ${styles.heroLogoLink}`} aria-label="WECUT home">
            <Image src="/media/we-cut-logo.svg" alt="" width={420} height={180} className={styles.heroLogoImage} priority />
          </Link>
          <div
            className={`${styles.heroTopRight} ${!headerBooking ? styles.heroTopRightWithoutBooking : ""}`}
          >
            <div className={styles.heroTopRightTools}>
              <div className={styles.heroLangGroup} role="group" aria-label="Language">
                <a
                  href={hrefUa}
                  className={`${styles.heroLangLink} ${lang === "ua" ? styles.heroLangActive : styles.heroLangInactive}`}
                  aria-current={lang === "ua" ? "true" : undefined}
                >
                  ua
                </a>
                <a
                  href={hrefEn}
                  className={`${styles.heroLangLink} ${lang === "en" ? styles.heroLangActive : styles.heroLangInactive}`}
                  aria-current={lang === "en" ? "true" : undefined}
                >
                  en
                </a>
              </div>
              <a
                href={ig}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className={`${styles.socialIconLink} ${styles.socialIconLinkInstagram}`}
              >
                <InstagramIcon />
              </a>
            </div>
            {headerBooking ? (
              <button
                type="button"
                data-booking-open
                className={`${styles.heroTopBookingBtn} ${styles.revealTopBooking}`}
              >
                {lang === "en" ? "Book online" : "on-line запис"}
              </button>
            ) : null}
          </div>
        </div>

        {!compact ? (
          <>
            <div className={styles.collage}>
              <div className={`${styles.collageCard} ${styles.cardA} ${styles.revealHero1}`}>
                <Image src="/media/hero-1.png" alt="Barber portrait" fill sizes="(max-width: 980px) 100vw, 42vw" unoptimized />
              </div>
              <div className={`${styles.collageCard} ${styles.cardB} ${styles.revealHero2}`}>
                <Image src="/media/hero-2.jpg" alt="Client haircut detail" fill sizes="(max-width: 980px) 100vw, 40vw" unoptimized />
              </div>
              <button
                id="hero-booking-trigger"
                type="button"
                data-booking-open
                className={`${styles.heroBookingRibbon} ${styles.revealBooking}`}
              >
                on-line запис
              </button>
            </div>

            <div className={styles.heroCopy}>
              <h1 className={styles.heroLandingTitle}>
                <span className={`${styles.heroLine} ${styles.revealTitleLine1}`}>Passionate about</span>
                <span className={`${styles.heroLine} ${styles.revealTitleLine2}`}>capturing life&apos;s most</span>
                <span className={`${styles.heroLine} ${styles.revealTitleLine3}`}>significant moments.</span>
              </h1>
              <div className={styles.heroSideActions}>
                <a href="tel:+380447772020" className={`${styles.floatingCallButton} ${styles.revealPhone}`} aria-label="Call WECUT">
                  <Image src="/media/hero-call-icon.png.png" alt="Call icon" width={44} height={44} />
                </a>
                <div className={`${styles.heroSideImage} ${styles.revealHero3}`}>
                  <Image src="/media/hero-3.png" alt="Barber tools setup" width={220} height={280} unoptimized />
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
