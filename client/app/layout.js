import { Geist, Geist_Mono } from "next/font/google";
import NavbarWrapper from "@/components/common/NavbarWrapper";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MindSpace | Mental Wellness",
  description: "Your safe space for mental wellness and journaling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50`}
      >
        <NavbarWrapper />
        {children}
      </body>
    </html>
  );
}
