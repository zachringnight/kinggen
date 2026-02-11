"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";

/* ── FadeIn ───────────────────────────────────── */

interface FadeInProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  duration?: number;
  className?: string;
}

export function FadeIn({
  children,
  direction = "up",
  delay = 0,
  duration = 0.5,
  className = "",
}: FadeInProps) {
  const offsets: Record<string, { x: number; y: number }> = {
    up: { x: 0, y: 30 },
    down: { x: 0, y: -30 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 },
    none: { x: 0, y: 0 },
  };
  const { x, y } = offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Stagger Container + Item ─────────────────── */

interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  className?: string;
}


export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = "",
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = "" }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── TiltCard ─────────────────────────────────── */

interface TiltCardProps {
  children: React.ReactNode;
  tiltAmount?: number;
  className?: string;
}

export function TiltCard({
  children,
  tiltAmount = 10,
  className = "",
}: TiltCardProps) {
  return (
    <motion.div
      whileHover={{
        rotateX: -tiltAmount / 2,
        rotateY: tiltAmount / 2,
        scale: 1.02,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={className}
      style={{ perspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Magnetic ─────────────────────────────────── */

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({
  children,
  strength = 0.2,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * strength;
    const y = (e.clientY - top - height / 2) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

/* ── ScrollProgress ───────────────────────────── */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-1 bg-brand-accent z-50"
    />
  );
}

/* ── FloatingActionButton ─────────────────────── */

interface FloatingActionButtonProps {
  href: string;
  icon: React.ReactNode;
  label: string;
}

export function FloatingActionButton({ href, icon, label }: FloatingActionButtonProps) {
  return (
    <motion.a
      href={href}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-brand-primary text-white px-5 py-3 rounded-full shadow-lg btn-hover-lift"
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </motion.a>
  );
}

/* ── AnimatedGradientBg ───────────────────────── */

export function AnimatedGradientBg({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 animate-gradient-shift ${className}`}
      style={{
        background:
          "linear-gradient(135deg, var(--color-brand-primary), var(--color-brand-secondary), var(--color-brand-accent), var(--color-brand-warm))",
        backgroundSize: "400% 400%",
      }}
      aria-hidden="true"
    />
  );
}

/* ── FloatingParticles ────────────────────────── */

interface FloatingParticlesProps {
  count?: number;
}

export function FloatingParticles({ count = 15 }: FloatingParticlesProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

/* ── GlassCard ────────────────────────────────── */

interface GlassCardProps {
  children: React.ReactNode;
  blur?: "sm" | "md" | "lg";
  className?: string;
}

export function GlassCard({
  children,
  blur = "md",
  className = "",
}: GlassCardProps) {
  const blurMap = { sm: "backdrop-blur-sm", md: "backdrop-blur-md", lg: "backdrop-blur-lg" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`bg-white/70 ${blurMap[blur]} border border-white/30 rounded-2xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── AnimatedBorderCard ───────────────────────── */

export function AnimatedBorderCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative rounded-2xl p-[2px] overflow-hidden ${className}`}>
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background: "linear-gradient(135deg, var(--color-brand-primary), var(--color-brand-accent), var(--color-brand-warm), var(--color-brand-primary))",
          backgroundSize: "300% 300%",
        }}
      />
      <div className="relative bg-white rounded-2xl p-6">{children}</div>
    </div>
  );
}

/* ── AnimatedDivider ──────────────────────────── */

interface AnimatedDividerProps {
  variant?: "wave" | "curve" | "zigzag";
  color?: string;
  className?: string;
}

export function AnimatedDivider({
  variant = "wave",
  color = "var(--color-brand-soft)",
  className = "",
}: AnimatedDividerProps) {
  const paths: Record<string, string> = {
    wave: "M0 64 C160 0 320 128 480 64 C640 0 800 128 960 64 L960 128 L0 128Z",
    curve: "M0 96 Q480 0 960 96 L960 128 L0 128Z",
    zigzag: "M0 64 L120 32 L240 96 L360 32 L480 96 L600 32 L720 96 L840 32 L960 64 L960 128 L0 128Z",
  };

  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 960 128"
        preserveAspectRatio="none"
        className="w-full h-12 md:h-16"
      >
        <path d={paths[variant]} fill={color} />
      </svg>
    </div>
  );
}

/* ── BlurInText ───────────────────────────────── */

interface BlurInTextProps {
  text: string;
  delay?: number;
  className?: string;
}

export function BlurInText({ text, delay = 0, className = "" }: BlurInTextProps) {
  return (
    <motion.span
      initial={{ filter: "blur(8px)", opacity: 0 }}
      whileInView={{ filter: "blur(0px)", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {text}
    </motion.span>
  );
}

/* ── TextSplitReveal ──────────────────────────── */

interface TextSplitRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

export function TextSplitReveal({ text, delay = 0, className = "" }: TextSplitRevealProps) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: delay + i * 0.08 }}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ── ImpactCounterSection ─────────────────────── */

interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

interface ImpactCounterSectionProps {
  stats: StatItem[];
  className?: string;
}

function AnimatedCounter({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.span ref={ref} className="font-heading text-4xl md:text-5xl font-bold gradient-text">
      {prefix}
      <motion.span
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        {isInView ? value : 0}
      </motion.span>
      {suffix}
    </motion.span>
  );
}

export function ImpactCounterSection({ stats, className = "" }: ImpactCounterSectionProps) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-${stats.length} gap-8 ${className}`}>
      {stats.map((stat, i) => (
        <div key={i} className="text-center">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
          <div className="text-text-muted text-sm uppercase tracking-wider mt-2">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── ParallaxSection ──────────────────────────── */

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxSection({
  children,
  speed = 0.5,
  className = "",
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * -100]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
