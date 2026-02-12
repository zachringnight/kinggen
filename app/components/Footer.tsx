import React from "react";
import Link from "next/link";
import { siteConfig, navLinks, footerLinks } from "../config/site";
import {
  PhoneIcon,
  MailIcon,
  LocationIcon,
  InstagramIcon,
  FacebookIcon,
  CrossIcon,
  HeartIcon,
} from "./Icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/bg-green.jpg)" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-brand-primary/80" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid gap-10 md:grid-cols-3">
            {/* Brand column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <CrossIcon className="w-6 h-6 text-brand-accent" />
                <span className="font-heading text-2xl font-bold">
                  {siteConfig.name}
                </span>
              </div>
              <p className="text-white/70 leading-relaxed mb-6">
                {siteConfig.tagline}
              </p>
              <div className="flex gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-heading text-lg font-bold mb-4">Navigation</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 mt-4 pt-4 border-t border-white/10">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-heading text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <PhoneIcon className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MailIcon className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-white/70 hover:text-white transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <LocationIcon className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                  <address className="text-white/70 not-italic">
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.line3}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.zip}
                  </address>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved. 501(c)(3) EIN: {siteConfig.ein}
            </p>
            <p className="flex items-center gap-1">
              Made with <HeartIcon className="w-4 h-4 text-brand-accent" /> for
              women in need
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
