"use client";

import { useState } from "react";
import { siteConfig } from "../config/site";
import {
  PageHero,
  Section,
  FadeIn,
  Button,
  PhoneIcon,
  MailIcon,
  LocationIcon,
  InstagramIcon,
  FacebookIcon,
} from "../components";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out by phone, email, or the form below."
        background="green-texture"
      />

      <Section variant="default" padding="xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact form */}
          <FadeIn direction="left">
            <div>
              <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
                Send a Message
              </h2>
              {submitted ? (
                <div className="bg-brand-soft rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-text-muted">Thank you for reaching out. We&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form
                  action={siteConfig.formspreeEndpoint}
                  method="POST"
                  onSubmit={() => setSubmitted(true)}
                  className="space-y-5"
                >
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-text-primary mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-lg border border-brand-accent/30 px-4 py-3 text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-text-primary mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-brand-accent/30 px-4 py-3 text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-text-primary mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      placeholder="How can we help?"
                      className="w-full rounded-lg border border-brand-accent/30 px-4 py-3 text-text-primary bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50 transition resize-y"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg">
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>

          {/* Contact info */}
          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
                  Direct Contact
                </h2>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary shrink-0">
                      <PhoneIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary">Phone</p>
                      <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="text-brand-primary hover:underline">
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary shrink-0">
                      <MailIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary">Email</p>
                      <a href={`mailto:${siteConfig.email}`} className="text-brand-primary hover:underline break-all">
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary shrink-0">
                      <LocationIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary">Mailing Address</p>
                      <address className="text-text-muted not-italic">
                        {siteConfig.address.line1}<br />
                        {siteConfig.address.line2}<br />
                        {siteConfig.address.line3}<br />
                        {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                      </address>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social */}
              <div>
                <h3 className="font-heading text-lg font-bold text-text-primary mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
                    aria-label="Facebook"
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
