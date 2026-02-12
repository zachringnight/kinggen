import {
  PageHero,
  Section,
} from "../components";
import { siteConfig } from "../config/site";

export const metadata = {
  title: "Privacy Policy",
  description: "KingGen Ministries privacy and confidentiality policy.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy & Confidentiality"
        subtitle="Your privacy is sacred to us."
        background="sage"
      />

      <Section variant="default" padding="xl">
        <div className="max-w-3xl mx-auto prose prose-lg prose-green">
          <h2 className="font-heading text-2xl font-bold mb-4">Our Commitment to Privacy</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            KingGen Ministries is committed to protecting the privacy and confidentiality of every
            person we serve. All counseling sessions are protected under pastoral privilege, and we
            adhere to the highest standards of professional ethics.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">Information We Collect</h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            When you contact us or use our services, we may collect:
          </p>
          <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
            <li>Your name and contact information</li>
            <li>Referral source information (with your consent)</li>
            <li>Information you share during counseling sessions</li>
            <li>Contact form submissions via our website</li>
          </ul>

          <h2 className="font-heading text-2xl font-bold mb-4">How We Protect Your Information</h2>
          <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
            <li>All counseling records are kept confidential under pastoral privilege</li>
            <li>Information is never shared without your explicit written consent</li>
            <li>Our website does not use tracking cookies or analytics that identify individual visitors</li>
            <li>Contact form submissions are processed through Formspree and are not stored on our servers</li>
            <li>Donation processing is handled securely through PayPal</li>
          </ul>

          <h2 className="font-heading text-2xl font-bold mb-4">Exceptions to Confidentiality</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            In accordance with Texas law, we are required to break confidentiality only in cases
            involving imminent danger to the client or others, suspected child abuse or neglect,
            or when required by court order. These situations are rare, and we will always discuss
            any such action with you first when possible.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">Contact Us</h2>
          <p className="text-text-secondary leading-relaxed">
            If you have any questions about our privacy practices, please contact us at{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-brand-primary hover:underline">
              {siteConfig.email}
            </a>{" "}
            or call{" "}
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`} className="text-brand-primary hover:underline">
              {siteConfig.phone}
            </a>.
          </p>
        </div>
      </Section>
    </>
  );
}
