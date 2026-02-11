import React from "react";

type HeroBackground =
  | "kinggen-branded"
  | "green-texture"
  | "green-art"
  | "sage"
  | "cream"
  | "cross-branded"
  | "cross-texture";

interface HeroProps {
  children: React.ReactNode;
  className?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  background?: HeroBackground;
  className?: string;
  children?: React.ReactNode;
}

const bgConfig: Record<HeroBackground, { image: string; overlay: string; textColor: string }> = {
  "kinggen-branded": {
    image: "/bg-green-alternate.png",
    overlay: "bg-brand-primary/70",
    textColor: "text-white",
  },
  "green-texture": {
    image: "/bg_green_texture_1920x1080.png",
    overlay: "bg-brand-primary/60",
    textColor: "text-white",
  },
  "green-art": {
    image: "/bg-green-alternate.png",
    overlay: "bg-brand-primary/50",
    textColor: "text-white",
  },
  sage: {
    image: "/bg-sage.jpg",
    overlay: "bg-white/30",
    textColor: "text-text-primary",
  },
  cream: {
    image: "/bg-light-stones.png",
    overlay: "bg-white/20",
    textColor: "text-text-primary",
  },
  "cross-branded": {
    image: "/bg-green-alternate.png",
    overlay: "bg-brand-primary/70",
    textColor: "text-white",
  },
  "cross-texture": {
    image: "/bg_green_texture_1920x1080.png",
    overlay: "bg-brand-primary/60",
    textColor: "text-white",
  },
};

export default function Hero({ children, className = "" }: HeroProps) {
  return (
    <section
      className={`relative min-h-[80vh] flex items-center hero-gradient overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" aria-hidden="true">
        <img src="/bg_white_cross.png" alt="" className="w-40 h-40 absolute bottom-12 right-12" />
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full py-20">
        {children}
      </div>
    </section>
  );
}

export function PageHero({
  title,
  subtitle,
  background = "kinggen-branded",
  className = "",
  children,
}: PageHeroProps) {
  const config = bgConfig[background];

  return (
    <section
      className={`relative py-20 md:py-28 overflow-hidden ${className}`}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${config.image})` }}
        aria-hidden="true"
      />
      {/* Overlay */}
      <div className={`absolute inset-0 ${config.overlay}`} aria-hidden="true" />
      {/* Cross watermark for cross variants */}
      {(background === "cross-branded" || background === "cross-texture") && (
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none" aria-hidden="true">
          <img src="/bg_white_cross.png" alt="" className="w-32 h-32 absolute bottom-8 right-8" />
        </div>
      )}
      {/* Content */}
      <div className={`relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center ${config.textColor}`}>
        <div className="decorative-line mx-auto mb-6 !bg-white/50" />
        <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-6 text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
