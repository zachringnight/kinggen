import {
  PageHero,
  Section,
} from "../components";
import { siteConfig } from "../config/site";

export const metadata = {
  title: "Disclaimer",
  description: "Legal disclaimer for KingGen Ministries website.",
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero
        title="Disclaimer"
        subtitle="Important legal information about our ministry and website."
        background="sage"
      />

      <Section variant="default" padding="xl">
        <div className="max-w-3xl mx-auto prose prose-lg prose-green">
          <h2 className="font-heading text-2xl font-bold mb-4">General Disclaimer</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            The information provided on this website and through our counseling services is for
            general informational and spiritual support purposes only. KingGen Ministries provides
            pastoral counseling, which is distinct from licensed professional counseling, psychiatry,
            or medical treatment.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">Not a Substitute for Professional Care</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            Our pastoral counseling services are not a substitute for licensed mental health
            treatment, medical care, or emergency services. If you are experiencing a mental
            health crisis or medical emergency, please contact emergency services immediately.
          </p>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
            <h3 className="font-heading text-lg font-bold text-red-800 mb-3">Crisis Resources</h3>
            <ul className="space-y-2 text-red-700">
              <li><strong>Emergency:</strong> Call <a href="tel:911" className="underline">911</a></li>
              <li><strong>Suicide & Crisis Lifeline:</strong> Call or text <a href="tel:988" className="underline font-bold">988</a> (24/7)</li>
              <li><strong>Crisis Text Line:</strong> Text HOME to <strong>741741</strong></li>
              <li><strong>National Domestic Violence Hotline:</strong> <a href="tel:18007997233" className="underline">1-800-799-7233</a></li>
            </ul>
          </div>

          <h2 className="font-heading text-2xl font-bold mb-4">No Guarantees</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            While we strive to provide compassionate, effective pastoral support, we cannot
            guarantee specific outcomes from counseling. Individual results vary, and healing
            is a process that takes time.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">Website Content</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            The content on this website is provided &quot;as is&quot; without warranties of any kind.
            While we strive to keep information accurate and up-to-date, we make no representations
            about the completeness, reliability, or accuracy of any information on this site.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">External Links</h2>
          <p className="text-text-secondary leading-relaxed mb-6">
            This website may contain links to external sites. KingGen Ministries is not responsible
            for the content, privacy practices, or availability of third-party websites.
          </p>

          <h2 className="font-heading text-2xl font-bold mb-4">Contact</h2>
          <p className="text-text-secondary leading-relaxed">
            If you have questions about this disclaimer, please contact us at{" "}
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
