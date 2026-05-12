"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import BookingWidget from "@/components/BookingWidget";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { useSiteLanguage } from "@/components/LanguageProvider";
import { contact } from "@/data/locations";
import { services } from "@/data/services";
import type { ServiceCategory } from "@/data/services";
import styles from "@/components/site.module.css";

function formatServicePrice(price: string): string {
  return price.replace(/ грн| UAH/gi, "").trim();
}

function renderServiceList(
  category: ServiceCategory,
  lang: "en" | "ua",
  itemsSubset: ServiceCategory["items"],
  desktopThreeCol: boolean
) {
  return (
    <ul className={styles.servicesSheetList}>
      {itemsSubset.flatMap((item, itemIndex) => {
        const padCount =
          desktopThreeCol && item.desktopAlignPadRowsBefore && item.desktopAlignPadRowsBefore > 0
            ? item.desktopAlignPadRowsBefore
            : 0;
        const pads = Array.from({ length: padCount }, (_, p) => (
          <li
            key={`${category.id}-align-pad-${item.en}-${item.ua}-${p}`}
            className={styles.servicesSheetAlignRowPhantom}
            aria-hidden="true"
          >
            <span>&#8203;</span>
            <strong>&#8203;</strong>
          </li>
        ));
        const row = (
          <li
            key={`${category.id}-${item.en}-${item.ua}-${itemIndex}`}
            className={!desktopThreeCol && item.spacingAfter ? styles.servicesSheetRowGapAfter : undefined}
          >
            <span>{item[lang]}</span>
            <strong>{formatServicePrice(item.price[lang])}</strong>
          </li>
        );
        return [...pads, row];
      })}
    </ul>
  );
}

export default function ServicesPage() {
  const { lang } = useSiteLanguage();
  const [desktopThreeCol, setDesktopThreeCol] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 981px)");
    const apply = () => setDesktopThreeCol(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <div className={`${styles.page} ${styles.servicesPage}`}>
      <Hero instagramUrl={contact.instagram} compact activeNav="services" />

      <section className={styles.servicesSheet}>
        <div className={styles.container}>
          <div className={styles.servicesSheetGrid}>
            {services.map((category, index) => (
              <article key={category.id} className={styles.servicesSheetCol}>
                <h2 className={styles.servicesSheetTitle}>
                  {category.titleLines ? (
                    <>
                      <span className={styles.servicesSheetTitleLine}>{category.titleLines[lang][0]}</span>
                      <span className={styles.servicesSheetTitleLine}>{category.titleLines[lang][1]}</span>
                    </>
                  ) : (
                    category.title[lang]
                  )}
                </h2>
                <p className={styles.servicesSheetLocation}>
                  <span className={styles.servicesSheetLocationInner}>
                    {index === 0 ? "UnitCity\u00A0&\u00A0Pechersk" : "UnitCity"}
                  </span>
                </p>
                {renderServiceList(category, lang, category.items, desktopThreeCol)}
              </article>
            ))}
          </div>
        </div>
      </section>

      <a href={`tel:${contact.phone}`} className={styles.servicesCallButton} aria-label="Call WECUT">
        <Image src="/media/hero-call-icon.png.png" alt="Call icon" width={44} height={44} />
      </a>

      <Footer className={styles.homeFixedFooter} />
      <BookingWidget />
    </div>
  );
}
