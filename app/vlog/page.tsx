export default function VlogPage() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Vlog</h1>
      <p className="mt-3 text-gray-700">Video messages and updates from LeeAnn.</p>

      {/* When your YouTube channel is ready, list recent videos here.
          For now, here’s an example embedded video. Replace the src with your video URL. */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="aspect-video overflow-hidden rounded-lg border">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Vlog video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        {/* Add more video embeds or build a small list from a JSON file later */}
      </div>
    </section>
  );
}
