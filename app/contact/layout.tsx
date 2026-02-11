import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with KingGen Ministries. Reach us by phone, email, or our contact form.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
