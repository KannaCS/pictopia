import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pictopia - Sewa Photobox Profesional untuk Event Anda",
  description: "Penyewaan photobox profesional untuk wedding, corporate event, festival, dan acara lainnya. Nikmati pengalaman fotografi yang memukau dengan layanan kami.",
  keywords: "photobox, sewa photobox, event photography, wedding photobox, corporate event, festival photobox",
  authors: [{ name: "Pictopia" }],
  openGraph: {
    title: "Pictopia - Sewa Photobox Profesional",
    description: "Penyewaan photobox profesional untuk berbagai acara",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
