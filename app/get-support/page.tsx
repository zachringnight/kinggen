"use client";

import { siteConfig } from "../config/site";
import {
  PageHero,
  Section,
  SectionHeader,
  Button,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  PhoneIcon,
  MailIcon,
  HeartIcon,
  ShieldIcon,
  CheckCircleIcon,
  AlertIcon,
  CalendarIcon,
} from "../components";

export default function GetSupportPage() {
  return (
    <>
      <PageHero
        title="Get Support"
        subtitle="Free, confidential, Gospel-centered counseling is available to you."
        background="cream"
      />

      {/* Crisis Banner */}
      <Section variant="default" padding="sm">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <AlertIcon className="w-5 h-5 text-red-500" />
            <h3 className="font-heading text-lg font-bold text-red-800">In Crisis?</h3>
          </div>
          <p className="text-red-700 mb-3">
            If you or someone you know is in immediate danger, please call <strong>911</strong>.
          </p>
          <p className="text-red-600">
            For the Suicide & Crisis Lifeline, call or text{" "}
            <a href="tel:988" className="font-bold underline">988</a> — available 24/7.
          </p>
        </div>
      </Section>

      {/* What to Expect */}
      <Section variant="default" padding="xl" watermark="cross">
        <SectionHeader
          title="What to Expect"
          subtitle="Here's how the counseling process works."
        />
        <div className="max-w-3xl mx-auto">
          <StaggerContainer className="space-y-6">
            {[
              { step: "1", icon: <PhoneIcon className="w-5 h-5" />, title: "Reach Out", desc: "Contact us by phone or email. Let us know a little about yourself and what you're going through. There's no pressure and no judgment." },
              { step: "2", icon: <CalendarIcon className="w-5 h-5" />, title: "Schedule Your First Session", desc: "We'll find a time that works for you. Sessions are conducted in a safe, private setting. Virtual options may be available." },
              { step: "3", icon: <HeartIcon className="w-5 h-5" />, title: "Begin Counseling", desc: "Your counselor will listen, support, and guide you using both clinical techniques and biblical wisdom. Every session is free." },
              { step: "4", icon: <CheckCircleIcon className="w-5 h-5" />, title: "Continue as Long as Needed", desc: "There's no limit on sessions. Counseling continues for as long as you benefit from it. We're committed to your healing journey." },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="flex gap-6 items-start bg-white rounded-xl p-6 card-hover">
                  <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center font-heading text-xl font-bold shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text-primary mb-2">{item.title}</h3>
                    <p className="text-text-muted">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      {/* Key Assurances */}
      <Section variant="light" padding="xl" watermark="stones-right">
        <SectionHeader
          title="Our Promise to You"
          subtitle="Every woman who walks through our door is treated with dignity and care."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <HeartIcon className="w-6 h-6" />, title: "Always Free", desc: "You will never be charged for counseling. Not now, not ever." },
            { icon: <ShieldIcon className="w-6 h-6" />, title: "Completely Confidential", desc: "Your sessions are protected under pastoral privilege." },
            { icon: <CheckCircleIcon className="w-6 h-6" />, title: "No Requirements", desc: "No church membership, referral, or insurance required." },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-xl p-6 text-center card-hover">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="font-heading text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Contact CTA */}
      <Section variant="primary" padding="xl">
        <FadeIn>
          <div className="text-center text-white max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Ready to Take the First Step?
            </h2>
            <p className="text-lg text-white/80 mb-8">
              You don&apos;t have to walk this road alone. Reach out today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} variant="white" size="lg" icon={<PhoneIcon className="w-5 h-5" />}>
                Call {siteConfig.phone}
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10" icon={<MailIcon className="w-5 h-5" />}>
                Email Us
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
