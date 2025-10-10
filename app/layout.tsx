import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KingGen Ministries",
  description: "Faith, teaching, and ministry resources from LeeAnn.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "KingGen Ministries",
    description: "Faith, teaching, and ministry resources from LeeAnn.",
    url: "https://kinggenministries.org",
    siteName: "KingGen Ministries",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Replace with your Adobe Fonts kit script (Cera Pro + Archivo) */}
        {/* Example: <link rel="stylesheet" href="https://use.typekit.net/XXXXXXX.css" /> */}
        {/* After publishing your kit, the font-family names become available */}
        <link rel="stylesheet" href="https://use.typekit.net/yqt0fpz.css" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Optional: Floating Donate button for easier access */}
        <div className="fixed bottom-5 right-5">
          <Link href="/donate" className="btn btn-primary shadow-lg">Donate</Link>
        </div>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-heading text-xl">KingGen Ministries</Link>
        <nav className="flex items-center gap-4">
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/appointments">Appointments</Link>
          <Link href="/vlog">Vlog</Link>
          <Link href="/podcast">Podcast</Link>
          <Link href="/donate" className="btn btn-primary">Donate</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-10 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="font-heading text-lg">KingGen Ministries</div>
          <p className="text-sm text-gray-600 mt-2">
            Copyright © {new Date().getFullYear()} KingGen Ministries. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href="/contact" className="btn btn-outline">Contact</a>
          <a href="/donate" className="btn btn-primary">Donate</a>
        </div>
      </div>
    </footer>
  );
}
