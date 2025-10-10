export default function ContactPage() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Contact</h1>
      <p className="mt-3 text-gray-700">
        Send a message and we’ll get back to you.
      </p>

      {/* Formspree setup:
         1) Create a form in Formspree
         2) Replace the action URL below with your endpoint (e.g., https://formspree.io/f/abcdxyz)
         3) In Formspree settings, enable email notifications to LeeAnn
      */}
      <form
        action="https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID"
        method="POST"
        className="mt-8 grid gap-4 max-w-xl"
      >
        <label className="grid gap-2">
          <span>Name</span>
          <input
            required
            type="text"
            name="name"
            className="border rounded-md px-3 py-2"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2">
          <span>Email</span>
          <input
            required
            type="email"
            name="email"
            className="border rounded-md px-3 py-2"
            placeholder="you@example.com"
          />
        </label>
        <label className="grid gap-2">
          <span>Message</span>
          <textarea
            required
            name="message"
            className="border rounded-md px-3 py-2 min-h-[140px]"
            placeholder="How can we help?"
          />
        </label>
        <button type="submit" className="btn btn-primary w-fit">Send</button>

        <p className="text-xs text-gray-500">
          This form is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply. (We can add hCaptcha later if desired.)
        </p>
      </form>
    </section>
  );
}
