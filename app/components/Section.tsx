import React from "react";

type SectionVariant =
  | "default"
  | "light"
  | "soft"
  | "primary"
  | "dark"
  | "art-cream"
  | "art-green"
  | "kinggen-branded"
  | "cross-light"
  | "cross-green";

type Padding = "none" | "sm" | "md" | "lg" | "xl";
type ContainerSize = "default" | "narrow" | "wide" | "full";
type Watermark =
  | "stones"
  | "stones-left"
  | "stones-right"
  | "logo"
  | "kinggen-bg"
  | "cross"
  | "cross-subtle"
  | "cross-left"
  | "cross-right"
  | "none";

interface SectionProps {
  children: React.ReactNode;
  variant?: SectionVariant;
  padding?: Padding;
  containerSize?: ContainerSize;
  watermark?: Watermark;
  className?: string;
  id?: string;
}

const variantStyles: Record<SectionVariant, string> = {
  default: "bg-brand-cream",
  light: "bg-brand-soft",
  soft: "bg-brand-light",
  primary: "bg-brand-primary text-white",
  dark: "bg-brand-primary text-white",
  "art-cream": "bg-brand-soft",
  "art-green": "bg-brand-primary text-white",
  "kinggen-branded": "bg-brand-primary text-white",
  "cross-light": "bg-brand-soft",
  "cross-green": "bg-brand-primary text-white",
};

const paddingStyles: Record<Padding, string> = {
  none: "",
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16",
  lg: "py-16 md:py-24",
  xl: "py-24 md:py-32",
};

const containerStyles: Record<ContainerSize, string> = {
  default: "max-w-6xl mx-auto px-4 sm:px-6",
  narrow: "max-w-3xl mx-auto px-4 sm:px-6",
  wide: "max-w-7xl mx-auto px-4 sm:px-6",
  full: "w-full px-4 sm:px-6",
};

function WatermarkOverlay({ watermark }: { watermark: Watermark }) {
  if (watermark === "none") return null;

  const watermarkMap: Record<string, { src: string; position: string; opacity: string; size: string }> = {
    stones: { src: "/logo_stack_cropped.png", position: "right-0 top-1/2 -translate-y-1/2", opacity: "opacity-[0.04]", size: "h-[80%] w-auto" },
    "stones-left": { src: "/logo_stack_cropped.png", position: "left-0 top-1/2 -translate-y-1/2", opacity: "opacity-[0.04]", size: "h-[80%] w-auto" },
    "stones-right": { src: "/logo_stack_cropped.png", position: "right-0 top-1/2 -translate-y-1/2", opacity: "opacity-[0.04]", size: "h-[80%] w-auto" },
    logo: { src: "/Untitled design.png", position: "right-8 bottom-8", opacity: "opacity-[0.06]", size: "h-40 w-auto" },
    "kinggen-bg": { src: "/bg-green-alternate.png", position: "inset-0", opacity: "opacity-[0.08]", size: "w-full h-full object-cover" },
    cross: { src: "/bg_white_cross.png", position: "right-8 bottom-8", opacity: "opacity-[0.06]", size: "h-40 w-40" },
    "cross-subtle": { src: "/bg_white_cross.png", position: "right-8 bottom-8", opacity: "opacity-[0.03]", size: "h-40 w-40" },
    "cross-left": { src: "/bg_white_cross.png", position: "left-8 bottom-8", opacity: "opacity-[0.06]", size: "h-40 w-40" },
    "cross-right": { src: "/bg_white_cross.png", position: "right-8 bottom-8", opacity: "opacity-[0.06]", size: "h-40 w-40" },
  };

  const config = watermarkMap[watermark];
  if (!config) return null;

  if (watermark === "kinggen-bg") {
    return (
      <div className={`absolute ${config.position} ${config.opacity} pointer-events-none`} aria-hidden="true">
        <img src={config.src} alt="" className={config.size} />
      </div>
    );
  }

  return (
    <div className={`absolute ${config.position} ${config.opacity} pointer-events-none`} aria-hidden="true">
      <img src={config.src} alt="" className={config.size} />
    </div>
  );
}

export default function Section({
  children,
  variant = "default",
  padding = "lg",
  containerSize = "default",
  watermark = "none",
  className = "",
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden ${variantStyles[variant]} ${paddingStyles[padding]} ${className}`}
    >
      <WatermarkOverlay watermark={watermark} />
      <div className={`relative z-10 ${containerStyles[containerSize]}`}>
        {children}
      </div>
    </section>
  );
}

/* SectionHeader sub-component */
interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  light = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""} ${className}`}>
      <div className={`decorative-line ${centered ? "mx-auto" : ""} mb-4`} />
      <h2
        className={`font-heading text-3xl md:text-4xl font-bold ${
          light ? "text-white" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg ${
            light ? "text-white/80" : "text-text-muted"
          } max-w-2xl ${centered ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
