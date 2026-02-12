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
  DollarIcon,
  GiftIcon,
  MailIcon,
  CheckCircleIcon,
  ShieldIcon,
} from "../components";

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Support Our Mission"
        subtitle="Your generosity funds free counseling for women who can't afford care."
        background="kinggen-branded"
      >
        <Button href={siteConfig.paypalUrl} variant="white" size="lg" external icon={<HeartIcon className="w-5 h-5" />}>
          Give via PayPal
        </Button>
      </PageHero>

      {/* Ways to Give */}
      <Section variant="default" padding="xl" watermark="cross">
        <SectionHeader
          title="Ways to Give"
          subtitle="Every dollar goes directly to funding free counseling sessions."
        />
        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          <StaggerItem>
            <div className="bg-white rounded-2xl p-8 shadow-sm card-hover border-2 border-brand-primary">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-brand-primary text-white flex items-center justify-center">
                  <DollarIcon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold">Give Online</h3>
                  <p className="text-text-muted text-sm">Secure payment via PayPal</p>
                </div>
              </div>
              <p className="text-text-secondary mb-6">
                Make a one-time or recurring donation through our secure PayPal giving page.
                All donations are tax-deductible.
              </p>
              <Button href={siteConfig.paypalUrl} variant="primary" fullWidth external icon={<HeartIcon className="w-4 h-4" />}>
                Donate Now via PayPal
              </Button>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="bg-white rounded-2xl p-8 shadow-sm card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-brand-soft text-brand-primary flex items-center justify-center">
                  <MailIcon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold">Give by Mail</h3>
                  <p className="text-text-muted text-sm">Send a check</p>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                Make checks payable to <strong>KingGen Ministries</strong> and mail to:
              </p>
              <address className="text-text-secondary not-italic bg-brand-soft rounded-lg p-4 mb-4">
                {siteConfig.address.line1}<br />
                {siteConfig.address.line2}<br />
                {siteConfig.address.line3}<br />
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
              </address>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </Section>

      {/* Your Impact */}
      <Section variant="light" padding="xl" watermark="stones-right">
        <SectionHeader
          title="Your Impact"
          subtitle="See how your giving transforms lives."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <HeartIcon className="w-6 h-6" />, title: "$25", desc: "Provides resource materials for one client" },
            { icon: <GiftIcon className="w-6 h-6" />, title: "$75", desc: "Funds one counseling session" },
            { icon: <ShieldIcon className="w-6 h-6" />, title: "$300", desc: "Sponsors a month of care for one woman" },
            { icon: <CheckCircleIcon className="w-6 h-6" />, title: "$900", desc: "Covers a full quarter of counseling" },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-xl p-6 text-center card-hover">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="font-heading text-3xl font-bold gradient-text mb-2">{item.title}</div>
                <p className="text-text-muted text-sm">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Tax Info */}
      <Section variant="soft" padding="lg">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-heading text-2xl font-bold mb-4">Tax-Deductible Giving</h3>
            <p className="text-text-secondary mb-2">
              KingGen Ministries is a registered 501(c)(3) nonprofit organization.
              All donations are tax-deductible to the extent allowed by law.
            </p>
            <p className="text-text-muted text-sm">
              EIN: <strong>{siteConfig.ein}</strong>
            </p>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
