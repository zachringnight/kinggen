import React from "react";
import Link from "next/link";

type LogoVariant = "horizontal" | "stacked" | "icon";
type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  variant?: LogoVariant;
  size?: LogoSize;
  className?: string;
  linkToHome?: boolean;
}

const sizeMap: Record<LogoSize, { horizontal: string; stacked: string; icon: string }> = {
  sm: { horizontal: "h-8", stacked: "h-12", icon: "h-10" },
  md: { horizontal: "h-10", stacked: "h-16", icon: "h-14" },
  lg: { horizontal: "h-14", stacked: "h-24", icon: "h-20" },
};

const srcMap: Record<LogoVariant, string> = {
  horizontal: "/logo-horizontal.png",
  stacked: "/logo-stacked.png",
  icon: "/logo-icon.png",
};

export default function Logo({
  variant = "stacked",
  size = "md",
  className = "",
  linkToHome = true,
}: LogoProps) {
  const img = (
    <img
      src={srcMap[variant]}
      alt="KingGen Ministries"
      className={`${sizeMap[size][variant]} w-auto object-contain ${className}`}
    />
  );

  if (linkToHome) {
    return <Link href="/">{img}</Link>;
  }
  return img;
}
