"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../config/site";
import Logo from "./Logo";
import Button from "./Button";
import { MenuIcon, XIcon, HeartIcon } from "./Icons";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Logo variant="horizontal" size="sm" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-brand-primary bg-brand-soft"
                    : "text-text-secondary hover:text-brand-primary hover:bg-brand-soft/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button
              href="/donate"
              variant="primary"
              size="sm"
              icon={<HeartIcon className="w-4 h-4" />}
              className="ml-2"
            >
              Donate
            </Button>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-brand-soft transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <XIcon className="w-6 h-6 text-text-primary" />
            ) : (
              <MenuIcon className="w-6 h-6 text-text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brand-soft bg-white">
          <nav className="max-w-6xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                  pathname === link.href
                    ? "text-brand-primary bg-brand-soft"
                    : "text-text-secondary hover:text-brand-primary hover:bg-brand-soft/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button href="/donate" variant="primary" fullWidth icon={<HeartIcon className="w-4 h-4" />}>
                Donate
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
