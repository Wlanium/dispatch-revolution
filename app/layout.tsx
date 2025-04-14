import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "../components/footer";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dispatch Revolution 2025",
  description: "Smarter Dispatch für Taxi, Kurier, Shuttle – mit KI & Herz",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
/*     <html lang="en">
      <head>
        <Script src="/random-favicon.js" strategy="afterInteractive" />
      </head>
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-900 text-white`}
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white bg-gradient-to-br from-slate-900 to-slate-700`}
      >

        {children}
        <Footer />
      </body>
    </html>
   */

    <html lang="de">
  <head>
        <Script src="/random-favicon.js" strategy="afterInteractive" />
  </head>
  <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-slate-900 to-slate-700 text-white`}>
    <div className="flex min-h-screen flex-col">
      
      {/* Inhalte kommen hierhin */}
      <main className="flex-grow">{children}</main>

      {/* Footer bleibt unten */}
      <Footer />
    </div>
  </body>
</html>

);
}


