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
  UsersIcon,
  ShieldIcon,
  PhoneIcon,
  ArrowRightIcon,
  BookOpenIcon,
} from "../components";

export default function ForReferrersPage() {
  return (
    <>
      <PageHero
        title="For Referrers"
        subtitle="Pastors, social workers, and community leaders — here's how to refer women to our ministry."
        background="green-texture"
      />

      {/* Who Can Refer */}
      <Section variant="default" padding="xl" watermark="stones-right">
        <SectionHeader
          title="Who Can Refer?"
          subtitle="We welcome referrals from trusted community partners."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <BookOpenIcon className="w-6 h-6" />, title: "Pastors & Ministers", desc: "Church leaders who identify women in their congregations who need counseling support." },
            { icon: <UsersIcon className="w-6 h-6" />, title: "Social Workers", desc: "Licensed professionals who encounter women in need of faith-based counseling resources." },
            { icon: <ShieldIcon className="w-6 h-6" />, title: "Community Leaders", desc: "Nonprofit staff, educators, and healthcare providers who serve women in need." },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-2xl p-8 shadow-sm card-hover">
                <div className="w-14 h-14 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary mb-5">
                  {item.icon}
                </div>
                <h3 className="font-heading text-xl font-bold text-text-primary mb-3">{item.title}</h3>
                <p className="text-text-muted">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Referral Process */}
      <Section variant="light" padding="xl" watermark="cross">
        <SectionHeader
          title="Referral Process"
          subtitle="Getting started is simple."
        />
        <div className="max-w-3xl mx-auto">
          <StaggerContainer className="space-y-6">
            {[
              { step: "1", title: "Contact Us", desc: "Call or email us with basic information about the woman you'd like to refer. No formal paperwork is required to start." },
              { step: "2", title: "Initial Screening", desc: "We'll have a brief conversation to ensure our services are a good fit and to understand the woman's needs." },
              { step: "3", title: "Schedule Counseling", desc: "We'll schedule an initial session directly with the client. All scheduling is flexible and confidential." },
              { step: "4", title: "Ongoing Support", desc: "Counseling continues for as long as needed. We'll keep referring partners updated (with client consent) on general progress." },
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

      {/* Confidentiality */}
      <Section variant="soft" padding="xl">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-center">
            <ShieldIcon className="w-12 h-12 mx-auto mb-4 text-brand-accent" />
            <h2 className="font-heading text-3xl font-bold mb-6">Confidentiality Promise</h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-4">
              All counseling sessions are protected under pastoral privilege. We take
              confidentiality seriously — your referral&apos;s privacy is our highest priority.
            </p>
            <p className="text-text-muted">
              Client information is never shared without explicit written consent, except in cases
              where safety requires legally mandated reporting.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* CTA */}
      <Section variant="primary" padding="xl">
        <FadeIn>
          <div className="text-center text-white max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Ready to Refer Someone?
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Contact us directly to start the referral process. We&apos;re here to help.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} variant="white" size="lg" icon={<PhoneIcon className="w-5 h-5" />}>
                Call {siteConfig.phone}
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10" icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
                Contact Form
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
