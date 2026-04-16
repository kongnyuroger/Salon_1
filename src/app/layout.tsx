import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kings Cut Barbershop | Premium Grooming",
  description:
    "Experience elite grooming at Kings Cut Barbershop. Expert barbers, precision cuts, beard sculpting, and luxury treatments. Book your appointment today.",
  keywords: [
    "barbershop",
    "haircut",
    "beard trim",
    "fade",
    "grooming",
    "premium barber",
  ],
  openGraph: {
    title: "Kings Cut Barbershop | Premium Grooming",
    description:
      "Experience elite grooming at Kings Cut Barbershop. Expert barbers, precision cuts, and luxury treatments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
