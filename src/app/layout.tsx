import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default:
      "Origen Travel Colombia | Turismo Consciente y Experiencias que Transforman",
    template: "%s | Origen Travel Colombia",
  },
  description:
    "Experiencias curadas de bienestar, naturaleza y turismo regenerativo en Colombia y el Quindío para mujeres que viajan solas y grupos de bienestar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-brand-canvas text-brand-forest font-sans antialiased selection:bg-brand-sand/30 selection:text-brand-forest">
        <AnalyticsScripts />
        {children}
      </body>
    </html>
  );
}
