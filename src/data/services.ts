export type LocalizedText = {
  en: string;
  ua: string;
};

export type ServiceItem = LocalizedText & {
  price: LocalizedText;
  spacingAfter?: boolean;
  syncRow?: 1 | 2;
  desktopAlignPadRowsBefore?: number;
};

export type ServiceCategory = {
  id: string;
  title: LocalizedText;
  titleLines?: { en: readonly [string, string]; ua: readonly [string, string] };
  items: ServiceItem[];
};

export const services: ServiceCategory[] = [
  {
    id: "haircut-beard",
    title: { en: "Haircut & beard care", ua: "Стрижка та догляд за бородою" },
    titleLines: {
      ua: ["Стрижка та догляд", "за бородою"],
      en: ["Haircut & grooming", "for the beard"],
    },
    items: [
      { en: "Clipper cut", ua: "Стрижка машинкою", price: { en: "900 UAH", ua: "900 грн" } },
      { en: "Haircut", ua: "Стрижка", price: { en: "1300 UAH", ua: "1300 грн" } },
      { en: "Beard trim", ua: "Стрижка бороди", price: { en: "900 UAH", ua: "900 грн" } },
      {
        en: "Clipper cut + beard trim",
        ua: "Стрижка машинкою + стрижка бороди",
        price: { en: "1700 UAH", ua: "1700 грн" },
      },
      {
        en: "Haircut + beard trim",
        ua: "Стрижка + стрижка бороди",
        price: { en: "2100 UAH", ua: "2100 грн" },
      },
      { en: "Traditional shave", ua: "Традиційне гоління", price: { en: "900 UAH", ua: "900 грн" } },
      {
        en: "Beard or hair camouflage",
        ua: "Камуфляж бороди чи волосся",
        price: { en: "from 950 UAH", ua: "від 950 грн" },
      },
    ],
  },
  {
    id: "face-care",
    title: { en: "Face care & massage", ua: "Догляд за обличчям та масаж" },
    titleLines: {
      ua: ["Догляд за обличчям", "та масаж"],
      en: ["Face care", "& massage"],
    },
    items: [
      {
        en: "Cleansing & hydration",
        ua: "Чистка та зволоження",
        price: { en: "1800 UAH", ua: "1800 грн" },
      },
      {
        en: "Full face care complex",
        ua: "Комплексний догляд за обличчям",
        price: { en: "2500 UAH", ua: "2500 грн" },
      },
      {
        en: "Peeling & hydration",
        ua: "Пілінг та зволоження",
        price: { en: "1500 UAH", ua: "1500 грн" },
      },
      {
        en: "Carboxytherapy",
        ua: "Карбоксітерапія",
        price: { en: "1200 UAH", ua: "1200 грн" },
      },
      {
        en: "Face massage — 30 min",
        ua: "Масаж обличчя - 30 хв.",
        price: { en: "1100 UAH", ua: "1100 грн" },
        desktopAlignPadRowsBefore: 1,
      },
      {
        en: "Face massage — 60 min",
        ua: "Масаж обличчя - 60 хв.",
        price: { en: "1500 UAH", ua: "1500 грн" },
      },
    ],
  },
  {
    id: "nail-service",
    title: { en: "Nail service", ua: "Нігтьовий сервіс" },
    items: [
      { en: "Manicure", ua: "Манікюр", price: { en: "800 UAH", ua: "800 грн" } },
      {
        en: "Pedicure",
        ua: "Педикюр",
        price: { en: "1200 UAH", ua: "1200 грн" },
      },
      {
        en: "Manicure + pedicure package",
        ua: "Комплекс манікюр + педикюр",
        price: { en: "1900 UAH", ua: "1900 грн" },
        desktopAlignPadRowsBefore: 1,
      },
      {
        en: "Spa hands or feet",
        ua: "Spa для рук чи ніг",
        price: { en: "300/400 UAH", ua: "300/400 грн" },
        desktopAlignPadRowsBefore: 1,
      },
      {
        en: "Badass manicure",
        ua: "Badass манікюр",
        price: { en: "1000-2000 UAH", ua: "1000-2000 грн" },
      },
    ],
  },
];
