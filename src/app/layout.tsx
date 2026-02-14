import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header";
import type { Metadata } from "next";
import { Bangers, Patrick_Hand } from "next/font/google";
import "./globals.css";

const bangers = Bangers({
  weight: "400",
  variable: "--font-bangers",
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand({
  weight: "400",
  variable: "--font-patrick-hand",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Create Web Dev Conspiracy Comics",
    template: "%s | Comic CSS Generator",
  },
  description:
    "Generate fun comic-style CSS art about web development conspiracies. Pick your characters, choose a scenario, and create shareable comic panels.",
  keywords: [
    "comic generator",
    "web development",
    "comic creator",
    "web dev humor",
  ],
  authors: [{ name: "Comic CSS Generator" }],
  metadataBase: new URL("https://comicss-generator.vercel.app"),
  openGraph: {
    title: "Comic CSS Generator – Create Web Dev Conspiracy Comics",
    description:
      "Generate fun comic-style CSS art about web development conspiracies. Pick your characters, choose a scenario, and create shareable comic panels.",
    type: "website",
    locale: "en_US",
    siteName: "Comic CSS Generator",
  },
  twitter: {
    card: "summary_large_image",
    title: "Comic CSS Generator – Create Web Dev Conspiracy Comics",
    description:
      "Generate fun comic-style CSS art about web development conspiracies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bangers.variable} ${patrickHand.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
