import { interviews } from "../data/content";
import ImagePlaceholder from "./ImagePlaceholder";

function InterviewCard({
  item,
}: {
  item: (typeof interviews.items)[number];
}) {
  const hasEmbed = Boolean(item.embedUrl);

  return (
    <article className="overflow-hidden rounded-sm border border-mist/80 bg-white/60 shadow-soft backdrop-blur-sm transition-shadow duration-300 hover:shadow-soft-hover">
      <div className="grid lg:grid-cols-2">
        <div className="relative">
          {hasEmbed ? (
            <div className="aspect-video w-full bg-ink">
              <iframe
                src={item.embedUrl}
                title={item.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <ImagePlaceholder
                src={item.thumbnail}
                alt={item.title}
                aspect="video"
              />
            </a>
          )}
        </div>

        <div className="flex flex-col justify-center p-8 md:p-10">
          <p className="text-xs font-medium uppercase tracking-widest text-champagne">
            {item.company}
          </p>
          <h3 className="mt-2 font-display text-2xl font-medium text-ink">
            {item.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-stone">
            {item.description}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-center"
            >
              观看访谈
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Interviews() {
  return (
    <section
      id="interviews"
      className="border-t border-mist/80 bg-white/30 section-padding"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="section-label mb-3">{interviews.role}</p>
          <h2 className="font-display text-4xl font-medium text-ink md:text-5xl">
            {interviews.sectionTitle}
          </h2>
          <p className="mt-2 text-lg font-medium text-champagne">
            {interviews.headline}
          </p>
          <p className="mt-5 text-base leading-relaxed text-stone">
            {interviews.description}
          </p>
        </div>

        <div className="space-y-10">
          {interviews.items.map((item) => (
            <InterviewCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={interviews.watchAllHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            查看更多访谈
          </a>
        </div>
      </div>
    </section>
  );
}
