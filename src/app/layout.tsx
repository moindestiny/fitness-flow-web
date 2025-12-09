import type { Metadata } from "next";
import { Oswald, Roboto } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import JoinCTA from "@/components/JoinCTA";

const oswald = Oswald({ 
  subsets: ["latin"], 
  variable: "--font-oswald",
  weight: ["300", "400", "500", "600", "700"]
});

const roboto = Roboto({ 
  subsets: ["latin"], 
  variable: "--font-roboto", 
  weight: ["300", "400", "500", "700"]
});

export const metadata: Metadata = {
  title: "FitnessFlow - Portfolio Edition",
  description: "High-performance gym website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${oswald.variable} ${roboto.variable} font-sans bg-brand-dark text-white`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <JoinCTA />
        <Footer />
      </body>
    </html>
  );
}