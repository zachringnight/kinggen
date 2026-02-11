"use client";

import {
  PageHero,
  Section,
  SectionHeader,
  Button,
  FeatureCard,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  CrossIcon,
  HeartIcon,
  BookOpenIcon,
  ShieldIcon,
  ArrowRightIcon,
  ChatIcon,
} from "../components";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About KingGen Ministries"
        subtitle="Rooted in faith. Committed to healing. Serving women with compassion."
        background="kinggen-branded"
      />

      {/* Mission */}
      <Section variant="default" padding="xl" watermark="stones-right">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <div>
              <div className="decorative-line mb-6" />
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-text-primary mb-6">
                Our Mission
              </h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-4">
                KingGen Ministries exists to provide free, Gospel-centered clinical pastoral
                counseling to women in need. We believe that every woman deserves access to
                compassionate, faith-based care — regardless of her financial situation.
              </p>
              <p className="text-text-secondary leading-relaxed mb-4">
                As a 501(c)(3) nonprofit, we rely on the generosity of donors, churches, and
                foundations to fund our counseling services. Every session is free to the client.
              </p>
              <p className="text-text-secondary leading-relaxed">
                Our counselor combines clinical training with deep scriptural knowledge, offering
                a unique blend of professional therapy and pastoral care that addresses the whole
                person — spirit, mind, and emotions.
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div className="bg-brand-soft rounded-2xl p-8 border border-brand-accent/20">
              <CrossIcon className="w-10 h-10 text-brand-accent mb-4" />
              <h3 className="font-heading text-2xl font-bold mb-4">Our Core Values</h3>
              <ul className="space-y-4">
                {[
                  "Gospel-centered in every session",
                  "Free to all clients, always",
                  "Complete pastoral confidentiality",
                  "Culturally sensitive and trauma-informed",
                  "Holistic care for the whole woman",
                ].map((value, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-text-secondary">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Approach */}
      <Section variant="light" padding="xl" watermark="cross">
        <SectionHeader
          title="Our Approach"
          subtitle="Clinical excellence meets pastoral compassion."
        />
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          <StaggerItem>
            <FeatureCard
              icon={<BookOpenIcon className="w-7 h-7" />}
              title="Scripture-Grounded"
              description="Every session is informed by biblical truth. We use Scripture as our foundation while employing evidence-based counseling techniques."
            />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard
              icon={<ShieldIcon className="w-7 h-7" />}
              title="Trauma-Informed"
              description="Our counselor is trained in trauma-informed care, creating a safe space for women to process pain and begin healing."
            />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard
              icon={<HeartIcon className="w-7 h-7" />}
              title="Whole-Person Care"
              description="We address spiritual, emotional, and relational needs — recognizing that true healing touches every dimension of life."
            />
          </StaggerItem>
        </StaggerContainer>
      </Section>

      {/* Speaking Requests */}
      <Section variant="primary" padding="xl">
        <FadeIn>
          <div className="text-center text-white max-w-2xl mx-auto">
            <ChatIcon className="w-10 h-10 mx-auto mb-4 text-brand-accent" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Speaking Engagements
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Our counselor is available for speaking engagements at churches, women&apos;s retreats,
              and community events. Topics include mental health awareness, grief recovery, and
              faith-based resilience.
            </p>
            <Button href="/contact" variant="white" size="lg" icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
              Request a Speaker
            </Button>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
