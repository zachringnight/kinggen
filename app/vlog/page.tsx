import { VlogVideo } from "@/types/content";
import vlogsData from "@/data/vlogs.json";

const vlogs: VlogVideo[] = vlogsData;

export default function VlogPage() {
  return (
    <section className="container py-12">
      <h1 className="font-heading text-3xl">Vlog</h1>
      <p className="mt-3 text-gray-700">Video messages and updates from LeeAnn.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {vlogs.map((video) => (
          <div key={video.id} className="flex flex-col gap-2">
            <div className="aspect-video overflow-hidden rounded-lg border">
              <iframe
                width="100%"
                height="100%"
                src={video.youtubeUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div>
              <h3 className="font-heading text-lg">{video.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{video.description}</p>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(video.publishDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
