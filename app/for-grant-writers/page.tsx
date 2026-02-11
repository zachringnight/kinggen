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
  HeartIcon,
  CheckCircleIcon,
  BuildingIcon,
  DollarIcon,
  ArrowRightIcon,
} from "../components";

export default function ForGrantWritersPage() {
  return (
    <>
      <PageHero
        title="For Grant Writers & Foundations"
        subtitle="Partner with us to fund free counseling for women in need."
        background="cross-branded"
      />

      {/* Organization Facts */}
      <Section variant="default" padding="xl" watermark="stones-right">
        <SectionHeader
          title="Organization Overview"
          subtitle="Key facts for grant applications and funding proposals."
        />
        <div className="max-w-4xl mx-auto">
          <StaggerContainer className="grid sm:grid-cols-2 gap-6">
            {[
              { label: "Organization Name", value: siteConfig.name },
              { label: "Tax Status", value: "501(c)(3) Nonprofit" },
              { label: "EIN", value: siteConfig.ein },
              { label: "Location", value: `${siteConfig.address.city}, ${siteConfig.address.state}` },
              { label: "Founded", value: "Faith-based counseling ministry" },
              { label: "Service Area", value: "North Texas / DFW Metroplex" },
            ].map((item, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-xl p-5 border border-brand-soft">
                  <p className="text-sm text-text-muted uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="font-heading text-lg font-bold text-text-primary">{item.value}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Section>

      {/* Mission & Impact */}
      <Section variant="light" padding="xl" watermark="cross">
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn direction="left">
            <div>
              <div className="decorative-line mb-6" />
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">Mission Statement</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-4">
                KingGen Ministries provides free, Gospel-centered clinical pastoral counseling
                to women in need. We serve women who face financial barriers to mental health
                care, offering professional counseling rooted in Scripture at no cost.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Our ministry bridges the gap between faith and clinical care, addressing the
                spiritual, emotional, and relational needs of women experiencing grief, trauma,
                anxiety, depression, and other life challenges.
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div>
              <div className="decorative-line mb-6" />
              <h2 className="font-heading text-3xl font-bold text-text-primary mb-6">Key Impact Areas</h2>
              <ul className="space-y-4">
                {[
                  "Free clinical pastoral counseling for underserved women",
                  "Scripture-based, trauma-informed therapeutic approach",
                  "Pastoral confidentiality protections for all clients",
                  "Partnership with churches and community organizations",
                  "Mental health education and awareness outreach",
                  "Crisis referral coordination (988 Suicide & Crisis Lifeline)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-brand-accent mt-0.5 shrink-0" />
                    <span className="text-text-secondary">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Funding Areas */}
      <Section variant="default" padding="xl" watermark="logo">
        <SectionHeader
          title="Funding Areas"
          subtitle="Grants support these core programs and operational needs."
        />
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <HeartIcon className="w-7 h-7" />, title: "Counseling Sessions", desc: "Direct funding for individual and group counseling sessions for women in financial need." },
            { icon: <BuildingIcon className="w-7 h-7" />, title: "Program Operations", desc: "Office space, administrative support, and technology infrastructure for service delivery." },
            { icon: <DollarIcon className="w-7 h-7" />, title: "Outreach & Education", desc: "Community mental health education, church partnerships, and awareness campaigns." },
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

      {/* CTA */}
      <Section variant="primary" padding="xl">
        <FadeIn>
          <div className="text-center text-white max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Partner With Us
            </h2>
            <p className="text-lg text-white/80 mb-4">
              For grant applications, Letters of Inquiry, or additional documentation,
              please contact us directly.
            </p>
            <p className="text-white/60 mb-8">
              EIN: {siteConfig.ein}
            </p>
            <Button href="/contact" variant="white" size="lg" icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
              Contact Us
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
