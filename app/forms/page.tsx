"use client";

import {
  PageHero,
  Section,
  SectionHeader,
  FadeIn,
  StaggerContainer,
  StaggerItem,
  DocumentIcon,
  DownloadIcon,
} from "../components";

export default function FormsPage() {
  return (
    <>
      <PageHero
        title="Forms & Resources"
        subtitle="Downloadable resources for clients and referrers."
        background="cream"
      />

      <Section variant="default" padding="xl" watermark="cross">
        <SectionHeader
          title="Downloadable Resources"
          subtitle="Click to download PDF versions of our forms and resources."
        />
        <StaggerContainer className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            { name: "Client Intake Form", desc: "Complete before your first session.", file: "/resources/client-intake-form.pdf" },
            { name: "Confidentiality Agreement", desc: "Our commitment to your privacy.", file: "/resources/confidentiality-agreement.pdf" },
            { name: "Referral Guide", desc: "Information for pastors and referrers.", file: "/resources/referral-guide.pdf" },
            { name: "Crisis Resources", desc: "Emergency contacts and hotlines.", file: "/resources/crisis-resources.pdf" },
          ].map((item, i) => (
            <StaggerItem key={i}>
              <a
                href={item.file}
                download
                className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-sm card-hover group"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-soft flex items-center justify-center text-brand-primary shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  <DocumentIcon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-bold text-text-primary mb-1">{item.name}</h3>
                  <p className="text-text-muted text-sm">{item.desc}</p>
                </div>
                <DownloadIcon className="w-5 h-5 text-text-muted shrink-0 mt-1 group-hover:text-brand-primary transition-colors" />
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <Section variant="light" padding="lg">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-text-muted italic">
              More resources coming soon. If you need a specific form or document,
              please contact us directly.
            </p>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
