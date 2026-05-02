import type { Metadata } from "next";
import { Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { geistSans } from "@/lib/fonts";
import { site } from "@/lib/site";

const notoUrdu = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ur"
      dir="rtl"
      className={`${geistSans.variable} ${notoUrdu.variable} h-full antialiased`}
    >
      <body
        className={`${notoUrdu.className} min-h-full flex flex-col bg-zinc-100 text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
