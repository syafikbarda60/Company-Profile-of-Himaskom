import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat, Spline_Sans_Mono, Sometype_Mono, Roboto_Mono, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sometypeMono = Sometype_Mono({
  variable: "--font-sometype-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const tempting = localFont({
  src: "../../public/fonts/Tempting - PERSONAL USE ONLY.otf",
  variable: "--font-tempting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HIMASKOM UNDIP - Himpunan Mahasiswa Teknik Komputer",
  description: "Website resmi Himpunan Mahasiswa Teknik Komputer Universitas Diponegoro. Mewadahi aspirasi dan kreativitas mahasiswa untuk masa depan digital.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${splineSansMono.variable} ${sometypeMono.variable} ${robotoMono.variable} ${playfairDisplay.variable} ${tempting.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
