import type { Metadata } from "next";
import { Hind_Siliguri, Jost, Manrope, Marcellus } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { BookmarksProvider } from "@/components/BookmarksProvider";
import "./globals.css";

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marcellus",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jost",
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hind-siliguri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Surokkha journal | Wellbeing, explained",
  description:
    "The Surokkha journal — calm, useful guidance for modern wellbeing and intimate care.",
  openGraph: {
    title: "Surokkha journal | Wellbeing, explained",
    description:
      "The Surokkha journal — calm, useful guidance for modern wellbeing and intimate care.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surokkha journal | Wellbeing, explained",
    description:
      "The Surokkha journal — calm, useful guidance for modern wellbeing and intimate care.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${marcellus.variable} ${manrope.variable} ${jost.variable} ${hindSiliguri.variable}`}
    >
      <body>
        <LanguageProvider>
          <BookmarksProvider>{children}</BookmarksProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
