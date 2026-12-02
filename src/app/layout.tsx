import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Kowri Pradeep Kumar — Orthopedic Surgeon",
  description:
    "Personal portfolio and curriculum vitae of Dr. Kowri Pradeep Kumar, MS Orthopedics, Managing Director and Chief Consultant at JJ Hospital, Tuni.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Dr. Kowri Pradeep Kumar — Orthopedic Surgeon",
    description:
      "Orthopedic surgery, joint replacement, arthroscopy, and trauma care at JJ Hospital, Tuni.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
