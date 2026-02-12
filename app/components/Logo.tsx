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

const sizeMap: Record<LogoSize, Record<LogoVariant, { container: string; text: string; icon: string }>> = {
  sm: {
    horizontal: { container: "h-8 flex-row gap-2", text: "text-lg", icon: "w-6 h-6" },
    stacked: { container: "h-12 flex-col gap-1", text: "text-lg", icon: "w-8 h-8" },
    icon: { container: "h-10", text: "sr-only", icon: "w-10 h-10" },
  },
  md: {
    horizontal: { container: "h-10 flex-row gap-2", text: "text-xl", icon: "w-8 h-8" },
    stacked: { container: "h-16 flex-col gap-1", text: "text-xl", icon: "w-10 h-10" },
    icon: { container: "h-14", text: "sr-only", icon: "w-14 h-14" },
  },
  lg: {
    horizontal: { container: "h-14 flex-row gap-3", text: "text-2xl", icon: "w-10 h-10" },
    stacked: { container: "h-24 flex-col gap-2", text: "text-2xl", icon: "w-14 h-14" },
    icon: { container: "h-20", text: "sr-only", icon: "w-20 h-20" },
  },
};

function LogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="var(--color-brand-primary, #1d4ed8)" />
      {/* Crown */}
      <path
        d="M14 30 L17 20 L21 25 L24 16 L27 25 L31 20 L34 30Z"
        fill="white"
        stroke="white"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Cross */}
      <rect x="22.5" y="12" width="3" height="14" rx="0.5" fill="white" opacity="0.3" />
      <rect x="19" y="16" width="10" height="3" rx="0.5" fill="white" opacity="0.3" />
    </svg>
  );
}

export default function Logo({
  variant = "stacked",
  size = "md",
  className = "",
  linkToHome = true,
}: LogoProps) {
  const styles = sizeMap[size][variant];

  const logo = (
    <span
      className={`inline-flex items-center ${styles.container} ${className}`}
      aria-label="KingGen Ministries"
    >
      <LogoIcon className={styles.icon} />
      <span className={`font-heading font-bold ${styles.text}`}>
        KingGen Ministries
      </span>
    </span>
  );

  if (linkToHome) {
    return <Link href="/">{logo}</Link>;
  }
  return logo;
}
