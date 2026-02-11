"use client";

import React, { useRef, useEffect, useState } from "react";

interface OptimizedBackgroundProps {
  src: string;
  className?: string;
  priority?: boolean;
  style?: React.CSSProperties;
}

export default function OptimizedBackground({
  src,
  className = "absolute inset-0",
  priority = false,
  style,
}: OptimizedBackgroundProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    if (priority || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [priority]);

  const optimizedDir = "/optimized";
  const filename = src.split("/").pop() || "";
  const webpPath = `${optimizedDir}/${filename.replace(/\.(png|jpg|jpeg)$/i, ".webp")}`;

  return (
    <div
      ref={ref}
      className={`${className} bg-cover bg-center bg-no-repeat pointer-events-none`}
      style={{
        ...style,
        backgroundImage: loaded ? `url(${webpPath}), url(${src})` : undefined,
        transition: "opacity 0.3s",
        opacity: loaded ? (style?.opacity ?? 1) : 0,
      }}
      aria-hidden="true"
    />
  );
}
