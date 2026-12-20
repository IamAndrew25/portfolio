import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import type { Locale } from "@/shared/i18n/locales";
import "@/app/globals.css";
import "@/shared/design-system/system-visuals.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({ variable: "--font-instrument-serif", subsets: ["latin"], weight: "400", display: "swap" });

export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
    return <html lang={locale}><body className={`${sans.variable} ${mono.variable} ${serif.variable}`}>{children}</body></html>;
}
