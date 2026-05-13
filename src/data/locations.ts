export type LocationCopy = {
  heading: { ua: string; en: string };
  /** Два абзаци інтро [перший, другий] */
  intro: { ua: readonly [string, string]; en: readonly [string, string] };
  /** [префікс днів, інтервал часу] — інтервал показується жирним */
  hours: { ua: readonly [string, string]; en: readonly [string, string] };
};

export type LocationItem = {
  slug: string;
  name: string;
  city: string;
  shortDescription: string;
  description: string;
  address: { ua: string; en: string };
  phone: string;
  /** Локальний формат для екрану (як у макеті). */
  phoneDisplay: string;
  mapUrl: string;
  services: string[];
  copy: LocationCopy;
  gallery: { type: "image" | "video"; src: string; alt?: string; poster?: string }[];
};

export const contact = {
  email: "hello@wecut.studio",
  phone: "+380447772020",
  instagram: "https://instagram.com/wecut",
};

/** E.164 → «+38 095 116 00 26» (як у макеті футера). */
export function formatPhoneForFooter(e164: string): string {
  const digits = e164.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("380")) {
    const rest = `0${digits.slice(3)}`;
    return `+38 ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 8)} ${rest.slice(8)}`;
  }
  return e164;
}

export const locations: LocationItem[] = [
  {
    slug: "kyiv-pechersk",
    name: "WECUT Pechersk",
    city: "Kyiv",
    shortDescription: "Flagship studio in Pechersk.",
    description:
      "WECUT Pechersk combines editorial minimalism with premium craftsmanship. Tailored cuts, detailed beard work, and modern care rituals.",
    address: { ua: "вул. Джона Маккейна, 26", en: "26 John McCain St" },
    phone: "+380951160026",
    phoneDisplay: "044 555 01 01",
    mapUrl: "https://maps.google.com/?q=WECUT+Pechersk",
    services: ["Signature Cut", "Skin Fade", "Beard Sculpting"],
    copy: {
      heading: { ua: "Pechersk", en: "Pechersk" },
      intro: {
        ua: [
          "WECUT District створений для швидкої та стабільної якості.",
          "Запишіться на швидке освіження, повний рестайлинг чи детальний догляд за бородою — поруч із вашими щоденними маршрутами.",
        ],
        en: [
          "WECUT District is built for fast, consistent quality.",
          "Book a quick refresh, a complete restyle, or beard detailing while staying close to your daily routes.",
        ],
      },
      hours: {
        ua: ["ПН - НД ", "10 - 22"],
        en: ["MON - SUN ", "10 - 22"],
      },
    },
    gallery: [
      { type: "image", src: "/media/photo-1_pechersk.png", alt: "WECUT Pechersk" },
      { type: "image", src: "/media/photo-2_pechersk.png", alt: "WECUT Pechersk" },
      { type: "image", src: "/media/photo-3_pechersk.png", alt: "WECUT Pechersk" },
      { type: "image", src: "/media/photo-4_pechersk.png", alt: "WECUT Pechersk" },
      { type: "image", src: "/media/photo-5_pechersk.png", alt: "WECUT Pechersk" },
    ],
  },
  {
    slug: "kyiv-unitcity",
    name: "WECUT UnitCity",
    city: "Kyiv",
    shortDescription: "Studio in UnitCity.",
    description:
      "WECUT UnitCity is built for fast, consistent quality. Book a quick refresh or a complete restyle close to your daily routes.",
    address: { ua: "вул. Гарета Джонса, 12", en: "12 Gareth Jones St" },
    phone: "+380951160026",
    phoneDisplay: "044 555 01 01",
    mapUrl: "https://maps.google.com/?q=WECUT+UnitCity",
    services: ["Signature Cut", "Long Hair Styling", "Beard Trim"],
    copy: {
      heading: { ua: "UnitCity", en: "UnitCity" },
      intro: {
        ua: [
          "WECUT District створений для швидкої та стабільної якості.",
          "Запишіться на швидке освіження, повний рестайлинг чи детальний догляд за бородою — поруч із вашими щоденними маршрутами.",
        ],
        en: [
          "WECUT District is built for fast, consistent quality.",
          "Book a quick refresh, a complete restyle, or beard detailing while staying close to your daily routes.",
        ],
      },
      hours: {
        ua: ["ПН - НД ", "10 - 22"],
        en: ["MON - SUN ", "10 - 22"],
      },
    },
    gallery: [
      { type: "image", src: "/media/photo-1_unitcity.png", alt: "WECUT UnitCity" },
      { type: "image", src: "/media/photo-2_unitcity.png", alt: "WECUT UnitCity" },
      { type: "image", src: "/media/photo-3_unitcity.png", alt: "WECUT UnitCity" },
      { type: "image", src: "/media/photo-4_unitcity.png", alt: "WECUT UnitCity" },
      { type: "image", src: "/media/photo-5_unitcity.png", alt: "WECUT UnitCity" },
    ],
  },
];
