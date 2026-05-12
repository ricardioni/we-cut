import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Послуги | WECUT",
  description: "Прайс та послуги WECUT.",
};

type Props = Readonly<{ children: ReactNode }>;

export default function ServicesLayout({ children }: Props) {
  return children;
}
