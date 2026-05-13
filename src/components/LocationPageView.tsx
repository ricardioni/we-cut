"use client";

import Image from "next/image";
import type { LocationItem } from "@/data/locations";
import { useSiteLanguage } from "@/components/LanguageProvider";
import styles from "./site.module.css";

type Props = {
  location: LocationItem;
};

type GalleryItem = LocationItem["gallery"][number];

function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

function renderGalleryTile(item: GalleryItem, location: LocationItem, key: string, revealClass?: string) {
  return (
    <div key={key} className={[styles.locationGalleryTile, revealClass].filter(Boolean).join(" ")}>
      <div className={styles.locationGalleryMedia}>
        {item.type === "video" ? (
          <video controls preload="none" playsInline poster={item.poster} className={styles.locationGalleryVideo}>
            <source src={item.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={item.src}
            alt={item.alt ?? location.name}
            fill
            className={styles.locationGalleryImg}
            sizes="(max-width: 900px) 50vw, 22vw"
            unoptimized
          />
        )}
      </div>
    </div>
  );
}

export default function LocationPageView({ location }: Props) {
  const { lang } = useSiteLanguage();
  const { copy } = location;
  const [main, ...tiles] = location.gallery;
  const paddedTiles = [...tiles];
  while (paddedTiles.length < 4 && main) {
    paddedTiles.push(main);
  }
  const four = paddedTiles.slice(0, 4);
  const [t0, t1, t2, t3] = four;
  const [hoursPrefix, hoursTime] = copy.hours[lang];

  return (
    <section className={styles.locationSection} aria-labelledby="location-heading">
      <div className={`${styles.container} ${styles.locationLayout}`}>
        <div className={styles.locationColIntro}>
          <div className={styles.locationIntroBlock}>
            <div className={styles.revealLocationIntro}>
              {copy.intro[lang].map((paragraph, index) => (
                <p key={index} className={styles.locationIntro}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
        <a
          href={telHref(location.phone)}
          className={`${styles.locationCallFab} ${styles.revealLocationCall}`}
          aria-label="Подзвонити в WECUT"
        >
          <Image src="/media/hero-call-icon.png.png" alt="" width={44} height={44} />
        </a>
        <div className={`${styles.locationColInfo} ${styles.revealLocationMeta}`}>
          <h1 id="location-heading" className={styles.locationHeading}>
            {copy.heading[lang]}
          </h1>
          <p className={styles.locationAddress}>
            <a
              href={location.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.locationAddressLink}
              aria-label={lang === "en" ? "Open in Google Maps" : "Відкрити в Google Maps"}
            >
              {location.address[lang]}
            </a>
          </p>
          <p className={styles.locationPhoneRow}>
            <a href={telHref(location.phone)}>{location.phoneDisplay}</a>
          </p>
          <p className={styles.locationHours}>
            <span className={styles.locationHoursPrefix}>{hoursPrefix}</span>
            <strong className={styles.locationHoursTime}>{hoursTime}</strong>
          </p>
        </div>

        <div className={styles.locationGallery}>
          {main ? (
            <div className={`${styles.locationGalleryMain} ${styles.revealLocationPhoto1}`}>
              <div className={styles.locationGalleryMedia}>
                {main.type === "video" ? (
                  <video controls preload="none" playsInline poster={main.poster} className={styles.locationGalleryVideo}>
                    <source src={main.src} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={main.src}
                    alt={main.alt ?? location.name}
                    fill
                    className={styles.locationGalleryImg}
                    sizes="(max-width: 900px) 100vw, 42vw"
                    unoptimized
                  />
                )}
              </div>
            </div>
          ) : null}
          {t0 && t2 ? (
            <div className={styles.locationGalleryColumnMid}>
              {renderGalleryTile(t0, location, `mid-0-${t0.src}`, styles.revealLocationPhoto2)}
              {renderGalleryTile(t2, location, `mid-2-${t2.src}`, styles.revealLocationPhoto4)}
            </div>
          ) : null}
          {t1 && t3 ? (
            <div className={styles.locationGalleryColumnRight}>
              {renderGalleryTile(t1, location, `right-1-${t1.src}`, styles.revealLocationPhoto3)}
              {renderGalleryTile(t3, location, `right-3-${t3.src}`, styles.revealLocationPhoto5)}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
