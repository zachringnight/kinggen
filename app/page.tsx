import Link from "next/link";

export default function HomePage() {
  return (
    <section className="container py-16">
      <div className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight">
            Empowering faith and growth through the Word.
          </h1>
          <p className="mt-5 text-lg text-gray-700">
            Welcome to KingGen Ministries. Explore teachings, connect with LeeAnn, and support the mission.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/donate" className="btn btn-primary">Donate</Link>
            <Link href="/appointments" className="btn btn-outline">Book Appointment</Link>
          </div>
        </div>
        <div className="rounded-lg border p-6 bg-gray-50">
          <h2 className="font-heading text-2xl">Latest Highlights</h2>
          <ul className="mt-4 space-y-3 list-disc list-inside">
            <li>New teaching series coming soon.</li>
            <li>Subscribe for podcast updates.</li>
            <li>Vlog launching this season.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
