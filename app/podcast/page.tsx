import { PodcastEpisode } from "@/types/content";
import podcastsData from "@/data/podcasts.json";

const podcasts: PodcastEpisode[] = podcastsData;

export default function PodcastPage() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Podcast</h1>
      <p className="mt-3 text-gray-700">
        Listen to messages on your favorite platform.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {podcasts.map((episode) => (
          <div key={episode.id} className="flex flex-col gap-2">
            <iframe
              style={{ borderRadius: 12 }}
              src={episode.spotifyUrl}
              width="100%"
              height="232"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title={episode.title}
            />
            <div>
              <h3 className="font-heading text-lg">{episode.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{episode.description}</p>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(episode.publishDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                {episode.duration && ` • ${episode.duration}`}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-sm text-gray-600">
        When you launch, we can host episodes on Spotify for Podcasters, Buzzsprout, or Transistor and auto-generate an RSS feed.
      </div>
    </section>
  );
}
