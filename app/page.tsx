"use client";

import {
  Hero,
  Section,
  SectionHeader,
  Button,
  FeatureCard,
  TestimonialCard,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  FloatingActionButton,
  ScrollProgress,
  FloatingParticles,
  AnimatedDivider,
  ImpactCounterSection,
  HeartIcon,
  ShieldIcon,
  UsersIcon,
  BookOpenIcon,
  CrossIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  SparklesIcon,
} from "./components";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />

      {/* Hero */}
      <Hero>
        <FloatingParticles count={12} />
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm px-4 py-2 rounded-full">
                <CrossIcon className="w-4 h-4" />
                501(c)(3) Nonprofit Ministry
              </div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Gospel-Centered Counseling for Women in Need
              </h1>
              <p className="text-lg text-white/80 max-w-lg">
                KingGen Ministries provides free clinical pastoral counseling,
                rooted in Scripture and delivered with professional care, to women
                who cannot afford it.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Button href="/donate" variant="white" size="lg" icon={<HeartIcon className="w-5 h-5" />}>
                  Support Our Mission
                </Button>
                <Button href="/for-referrers" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10" icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
                  Refer a Client
                </Button>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="hidden md:grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 text-white">
                  <ShieldIcon className="w-8 h-8 mb-3 text-brand-accent" />
                  <h3 className="font-heading text-lg font-bold">Confidential</h3>
                  <p className="text-sm text-white/70 mt-1">Complete privacy and pastoral protection</p>
                </div>
                <div className="glass rounded-2xl p-6 text-white">
                  <BookOpenIcon className="w-8 h-8 mb-3 text-brand-accent" />
                  <h3 className="font-heading text-lg font-bold">Scripture-Based</h3>
                  <p className="text-sm text-white/70 mt-1">Biblical wisdom meets clinical training</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="glass rounded-2xl p-6 text-white">
                  <HeartIcon className="w-8 h-8 mb-3 text-brand-accent" />
                  <h3 className="font-heading text-lg font-bold">Always Free</h3>
                  <p className="text-sm text-white/70 mt-1">No cost to clients, ever</p>
                </div>
                <div className="glass rounded-2xl p-6 text-white">
                  <UsersIcon className="w-8 h-8 mb-3 text-brand-accent" />
                  <h3 className="font-heading text-lg font-bold">For Women</h3>
                  <p className="text-sm text-white/70 mt-1">Specialized care for women&apos;s unique needs</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Hero>

      <AnimatedDivider variant="wave" color="var(--color-brand-soft)" />

      {/* Impact Stats */}
      <Section variant="light" padding="lg">
        <FadeIn>
          <ImpactCounterSection
            stats={[
              { value: 100, suffix: "%", label: "Free to Clients" },
              { value: 0, suffix: "", prefix: "$", label: "Cost to Women" },
              { value: 501, suffix: "(c)(3)", label: "Tax-Exempt Status" },
            ]}
          />
        </FadeIn>
      </Section>

      {/* What We Do */}
      <Section variant="default" padding="xl" watermark="stones-right">
        <SectionHeader
          title="What We Do"
          subtitle="We bridge the gap between faith and professional counseling, serving women who have nowhere else to turn."
        />
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          <StaggerItem>
            <FeatureCard
              icon={<BookOpenIcon className="w-7 h-7" />}
              title="Clinical Pastoral Counseling"
              description="Professional counseling grounded in Scripture, addressing the whole person — spirit, mind, and emotions."
            />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard
              icon={<ShieldIcon className="w-7 h-7" />}
              title="Complete Confidentiality"
              description="All sessions are protected under pastoral privilege. Your story stays between you and your counselor."
            />
          </StaggerItem>
          <StaggerItem>
            <FeatureCard
              icon={<HeartIcon className="w-7 h-7" />}
              title="No-Cost Care"
              description="Every session is free. We believe finances should never be a barrier to healing and hope."
            />
          </StaggerItem>
        </StaggerContainer>
      </Section>

      <AnimatedDivider variant="curve" color="var(--color-brand-light)" />

      {/* Who We Serve */}
      <Section variant="soft" padding="xl" watermark="cross">
        <SectionHeader
          title="Who We Serve"
          subtitle="We walk alongside women facing life's toughest seasons."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <UsersIcon className="w-6 h-6" />, text: "Women experiencing grief or loss" },
            { icon: <ShieldIcon className="w-6 h-6" />, text: "Survivors of abuse or trauma" },
            { icon: <HeartIcon className="w-6 h-6" />, text: "Women battling anxiety or depression" },
            { icon: <SparklesIcon className="w-6 h-6" />, text: "Those seeking spiritual direction" },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <div className="bg-white rounded-xl p-6 text-center card-hover">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <p className="text-text-secondary font-medium">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Testimonials Preview */}
      <Section variant="primary" padding="xl">
        <SectionHeader
          title="Stories of Hope"
          subtitle="Real words from real women whose lives have been touched by our ministry."
          light
        />
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          <StaggerItem>
            <TestimonialCard
              quote="For the first time in years, I felt heard — really heard. The counselor didn't just listen; she pointed me back to God's promises."
              author="Sarah"
              role="Counseling Client"
            />
          </StaggerItem>
          <StaggerItem>
            <TestimonialCard
              quote="I was drowning in grief and couldn't afford help. KingGen gave me hope when I had none. I am forever grateful."
              author="Michelle"
              role="Counseling Client"
            />
          </StaggerItem>
          <StaggerItem>
            <TestimonialCard
              quote="As a pastor, I needed somewhere to refer women in my congregation. KingGen has been an answer to prayer."
              author="Pastor James"
              role="Referring Pastor"
            />
          </StaggerItem>
        </StaggerContainer>
        <FadeIn className="text-center mt-10">
          <Button href="/testimonials" variant="white" icon={<ArrowRightIcon className="w-4 h-4" />} iconPosition="right">
            Read More Stories
          </Button>
        </FadeIn>
      </Section>

      {/* How to Help */}
      <Section variant="default" padding="xl" watermark="logo">
        <SectionHeader
          title="How You Can Help"
          subtitle="Every gift and every referral changes a life."
        />
        <div className="grid md:grid-cols-3 gap-8">
          <FadeIn delay={0}>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-primary text-white flex items-center justify-center mx-auto mb-5">
                <HeartIcon className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Donate</h3>
              <p className="text-text-muted mb-4">
                Your tax-deductible gift funds free counseling sessions for women who can&apos;t afford care.
              </p>
              <Button href="/donate" variant="primary" size="sm">Give Now</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-accent text-white flex items-center justify-center mx-auto mb-5">
                <UsersIcon className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Refer</h3>
              <p className="text-text-muted mb-4">
                Pastors, social workers, and community leaders — send women our way.
              </p>
              <Button href="/for-referrers" variant="outline" size="sm">Learn How</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-warm text-white flex items-center justify-center mx-auto mb-5">
                <CheckCircleIcon className="w-8 h-8" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-3">Grant Partners</h3>
              <p className="text-text-muted mb-4">
                Foundations and grant writers — discover how to partner with our mission.
              </p>
              <Button href="/for-grant-writers" variant="outline" size="sm">Partner With Us</Button>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* CTA */}
      <Section variant="kinggen-branded" padding="xl">
        <FadeIn>
          <div className="text-center text-white max-w-2xl mx-auto">
            <CrossIcon className="w-10 h-10 mx-auto mb-4 text-brand-accent animate-cross-glow" />
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Every Woman Deserves to Be Heard
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Help us continue providing free, Gospel-centered counseling to women in need. Your support makes healing possible.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/donate" variant="white" size="lg" icon={<HeartIcon className="w-5 h-5" />}>
                Donate Today
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10">
                Get in Touch
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>

      <FloatingActionButton
        href="/donate"
        icon={<HeartIcon className="w-5 h-5" />}
        label="Donate"
      />
    </>
  );
}
