import { notFound } from "next/navigation";
import BookingWidget from "@/components/BookingWidget";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LocationPageView from "@/components/LocationPageView";
import { contact, locations } from "@/data/locations";
import styles from "@/components/site.module.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);
  if (!location) return { title: "Location | WECUT" };
  return { title: `${location.name} | WECUT`, description: location.shortDescription };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const location = locations.find((item) => item.slug === slug);

  if (!location) {
    notFound();
  }

  const activeNav = location.slug === "kyiv-center" ? "pechersk" : "unitcity";

  return (
    <div className={`${styles.page} ${styles.locationPage}`}>
      <Hero compact instagramUrl={contact.instagram} activeNav={activeNav} />
      <LocationPageView location={location} />
      <BookingWidget />
      <Footer />
    </div>
  );
}
