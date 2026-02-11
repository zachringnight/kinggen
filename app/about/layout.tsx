import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about KingGen Ministries — our mission, approach, and the heart behind free Gospel-centered counseling for women.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
