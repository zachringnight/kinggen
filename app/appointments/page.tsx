"use client";

import { useEffect } from "react";

export default function AppointmentsPage() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Book an Appointment</h1>
      <p className="mt-3 text-gray-700">
        Use the scheduler below, or call directly to book.
      </p>

      <div className="mt-6 flex gap-3">
        <a href="tel:+1-817-682-4341" className="btn btn-outline">Call to Book</a>
        <a href="mailto:kinggencounseling@gmail.com" className="btn btn-outline">Email</a>
      </div>

      <div className="mt-8">
        {/* Replace data-url with LeeAnn's Calendly scheduling link */}
        <div
          className="calendly-inline-widget"
          data-url="https://calendly.com/YOUR-CALENDLY-USERNAME/30min"
          style={{ minWidth: "320px", height: "750px" }}
        />
        <noscript>
          Calendly requires JavaScript. If you prefer,{" "}
          <a
            href="https://calendly.com/YOUR-CALENDLY-USERNAME/30min"
            className="text-brand-primary underline"
            target="_blank"
          >
            open the scheduler
          </a>.
        </noscript>
      </div>

      <div className="mt-8 text-sm text-gray-600">
        Tip: In Calendly settings, enable Email + SMS notifications so LeeAnn is notified every time someone books.
      </div>
    </section>
  );
}
