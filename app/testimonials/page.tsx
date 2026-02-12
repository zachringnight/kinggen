"use client";

import {
  PageHero,
  Section,
  SectionHeader,
  Button,
  TestimonialCard,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  HeartIcon,
  ArrowRightIcon,
} from "../components";

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Stories of Hope"
        subtitle="Real words from real women whose lives have been touched by our ministry."
        background="sage"
      />

      {/* Testimonials */}
      <Section variant="default" padding="xl" watermark="cross">
        <SectionHeader
          title="What Our Clients Say"
          subtitle="Names have been changed to protect privacy."
        />
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          <StaggerItem>
            <TestimonialCard
              quote="For the first time in years, I felt heard — really heard. The counselor didn't just listen; she pointed me back to God's promises. I walked in broken, but I'm walking out with hope."
              author="Sarah"
              role="Counseling Client"
              initial="S"
            />
          </StaggerItem>
          <StaggerItem>
            <TestimonialCard
              quote="I was drowning in grief and couldn't afford help anywhere. KingGen gave me hope when I had none. The counseling was professional, compassionate, and rooted in faith. I am forever grateful."
              author="Michelle"
              role="Counseling Client"
              initial="M"
            />
          </StaggerItem>
          <StaggerItem>
            <TestimonialCard
              quote="As a pastor, I needed a trusted place to refer women in my congregation who needed more than I could provide. KingGen has been an answer to prayer — professional, confidential, and Christ-centered."
              author="Pastor James"
              role="Referring Pastor"
              initial="J"
            />
          </StaggerItem>
        </StaggerContainer>
      </Section>

      {/* Social Images */}
      <Section variant="light" padding="xl" watermark="stones-right">
        <SectionHeader
          title="Follow Our Ministry"
          subtitle="Stay connected with KingGen Ministries through our social channels."
        />
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { src: "/social-hero.png", alt: "National Day of Prayer for Mental Illness" },
            { src: "/social-prayer.png", alt: "Prayer support and crisis resources" },
            { src: "/social-scripture.png", alt: "Scripture encouragement" },
          ].map((img, i) => (
            <StaggerItem key={i}>
              <div className="rounded-2xl overflow-hidden shadow-sm card-hover">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full aspect-square object-cover"
                />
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
              Your Story Matters Too
            </h2>
            <p className="text-lg text-white/80 mb-8">
              If you&apos;re a woman in need of support, or if you know someone who is,
              reach out. Help is free, confidential, and available now.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/get-support" variant="white" size="lg" icon={<HeartIcon className="w-5 h-5" />}>
                Get Support
              </Button>
              <Button href="/donate" variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/10" icon={<ArrowRightIcon className="w-5 h-5" />} iconPosition="right">
                Support the Mission
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
