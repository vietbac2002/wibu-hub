import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/navigation";
import RandomRecommendation from "@/components/random-recommendation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OtakuHub",
  description: "Theo dõi anime theo cách của bạn",
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png", sizes: "32x32" }
    ],
    shortcut: [
      { url: "/images/logo.png", type: "image/png", sizes: "32x32" }
    ],
    apple: [
      { url: "/images/logo.png", type: "image/png", sizes: "180x180" }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="ml-64 p-8">
          {/* {renderSection()} */}
          {children}
          <RandomRecommendation />
        </main>
      </body>
    </html>
  );
}
