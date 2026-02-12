import "./globals.css";
import type { Metadata } from "next";
import { Header, Footer } from "./components";

export const metadata: Metadata = {
  title: {
    default: "KingGen Ministries | Gospel-Centered Counseling for Women",
    template: "%s | KingGen Ministries",
  },
  description:
    "A 501(c)(3) nonprofit providing free clinical pastoral counseling for women in need.",
  openGraph: {
    title: "KingGen Ministries",
    description:
      "Free Gospel-centered clinical pastoral counseling for women in need.",
    url: "https://kinggenministries.org",
    siteName: "KingGen Ministries",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Nunito+Sans:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
