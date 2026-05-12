import type { Metadata } from "next";
import type { ReactNode } from "react";
import EasyWeekEmbed from "@/components/EasyWeekEmbed";
import LanguageProvider from "@/components/LanguageProvider";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "WECUT | Editorial Barbershop Chain",
  description: "Modern responsive website for the WECUT barbershop chain.",
};

type Props = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: Props) {
  return (
    <html lang="uk">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
        <EasyWeekEmbed />
      </body>
    </html>
  );
}
