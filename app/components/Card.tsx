import React from "react";

/* ── Base Card ────────────────────────────────── */

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm card-hover ${className}`}>
      {children}
    </div>
  );
}

/* ── Feature Card ─────────────────────────────── */

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, className = "" }: FeatureCardProps) {
  return (
    <div className={`bg-white rounded-2xl p-8 shadow-sm card-hover card-shine ${className}`}>
      <div className="w-14 h-14 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary mb-5">
        {icon}
      </div>
      <h3 className="font-heading text-xl font-bold text-text-primary mb-3">{title}</h3>
      <p className="text-text-muted leading-relaxed">{description}</p>
    </div>
  );
}

/* ── Service Card ─────────────────────────────── */

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
  className?: string;
}

export function ServiceCard({
  icon,
  title,
  description,
  features = [],
  className = "",
}: ServiceCardProps) {
  return (
    <div className={`bg-white rounded-2xl p-8 shadow-sm card-hover border border-brand-soft ${className}`}>
      <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6">
        {icon}
      </div>
      <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">{title}</h3>
      <p className="text-text-muted mb-5">{description}</p>
      {features.length > 0 && (
        <ul className="space-y-2">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-text-secondary">
              <svg className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Testimonial Card ─────────────────────────── */

interface TestimonialCardProps {
  quote: string;
  author: string;
  role?: string;
  initial?: string;
  className?: string;
}

export function TestimonialCard({
  quote,
  author,
  role,
  initial,
  className = "",
}: TestimonialCardProps) {
  return (
    <div className={`bg-white rounded-2xl p-8 shadow-sm card-hover ${className}`}>
      <div className="text-brand-accent mb-4">
        <svg className="w-8 h-8 opacity-40" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21zM15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
        </svg>
      </div>
      <p className="text-text-secondary italic leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-sm">
          {initial || author.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-text-primary">{author}</p>
          {role && <p className="text-sm text-text-muted">{role}</p>}
        </div>
      </div>
    </div>
  );
}

/* ── Stat Card ────────────────────────────────── */

interface StatCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatCard({ value, label, className = "" }: StatCardProps) {
  return (
    <div className={`text-center p-6 ${className}`}>
      <div className="font-heading text-4xl md:text-5xl font-bold gradient-text mb-2">{value}</div>
      <div className="text-text-muted text-sm uppercase tracking-wider">{label}</div>
    </div>
  );
}
