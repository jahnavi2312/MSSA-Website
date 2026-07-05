import type { Metadata } from "next";
import { Space_Grotesk, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-clean",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-luxury",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mysuru Sports Shooting Academy",
  description: "Premier championship marksmanship range.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${playfairDisplay.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}