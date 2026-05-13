import { formatPhoneForFooter, locations } from "@/data/locations";
import styles from "./site.module.css";

type Props = {
  className?: string;
};

export default function Footer({ className }: Props) {
  const pech = locations.find((l) => l.slug === "kyiv-pechersk");
  const unit = locations.find((l) => l.slug === "kyiv-unitcity");

  if (!pech || !unit) {
    return null;
  }

  return (
    <footer className={`${styles.footer} ${className ?? ""}`}>
      <div className={`${styles.container} ${styles.footerInner}`}>
        <div className={styles.footerGroup} role="group" aria-label={pech.name}>
          <span className={styles.footerBrand}>{pech.name}</span>
          <a className={styles.footerPhone} href={`tel:${pech.phone.replace(/\s/g, "")}`}>
            {formatPhoneForFooter(pech.phone)}
          </a>
          <span className={styles.footerAddress}>{pech.address.ua}</span>
        </div>
        <div className={styles.footerGroup} role="group" aria-label={unit.name}>
          <span className={styles.footerBrand}>{unit.name}</span>
          <a className={styles.footerPhone} href={`tel:${unit.phone.replace(/\s/g, "")}`}>
            {formatPhoneForFooter(unit.phone)}
          </a>
          <span className={styles.footerAddress}>{unit.address.ua}</span>
        </div>
      </div>
    </footer>
  );
}
