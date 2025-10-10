export default function PodcastPage() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Podcast</h1>
      <p className="mt-3 text-gray-700">
        Listen to messages on your favorite platform. We’ll add Spotify/Apple embeds when ready.
      </p>

      {/* Example: Spotify episode embed (replace with your show/episode URLs later) */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <iframe
          style={{ borderRadius: 12 }}
          src="https://open.spotify.com/embed/episode/7makk4oTQel546B0PZlDM5?utm_source=generator"
          width="100%"
          height="232"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
        {/* Add more embeds or fetch from a JSON list later */}
      </div>

      <div className="mt-8 text-sm text-gray-600">
        When you launch, we can host episodes on Spotify for Podcasters, Buzzsprout, or Transistor and auto-generate an RSS feed.
      </div>
    </section>
  );
}
