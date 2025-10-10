"use client";

import { useEffect } from "react";

export default function DonatePage() {
  useEffect(() => {
    // Donorbox embed loader
    const script = document.createElement("script");
    script.src = "https://donorbox.org/widget.js";
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Support the Ministry</h1>
      <p className="mt-3 text-gray-700">
        Your generosity fuels ministry efforts, outreach, and resources.
      </p>

      <div className="mt-8">
        {/* Replace data-campaign-id with your Donorbox campaign ID */}
        {/* You can also use iframe embed code provided by Donorbox if preferred */}
        <div
          className="dbox-donation-widget"
          data-donation-widget-id="replace_with_your_campaign_id"
          data-org="donorbox"
        />
        <noscript>
          Donorbox requires JavaScript. If you prefer,{" "}
          <a
            href="https://donorbox.org/your-campaign-slug"
            className="text-brand-primary underline"
            target="_blank"
          >
            give on our secure donation page
          </a>.
        </noscript>
      </div>

      <div className="mt-10 text-sm text-gray-600">
        Prefer PayPal/Stripe? We can add quick-pay buttons here too.
      </div>
    </section>
  );
}
