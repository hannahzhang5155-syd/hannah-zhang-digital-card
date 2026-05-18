import type { BusinessCard as BusinessCardType } from "../data/content";
import ImagePlaceholder from "./ImagePlaceholder";

type Props = {
  business: BusinessCardType;
  index: number;
};

export default function BusinessCard({ business, index }: Props) {
  const hasEmbed = Boolean(business.embedUrl);
  const isLogoCard = ["bws", "bmi"].includes(business.id);

  return (
    <article
      className="group animate-fade-up overflow-hidden rounded-sm border border-mist/80 bg-white/70 shadow-soft backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-champagne/40 hover:shadow-soft-hover"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="relative">
        {hasEmbed ? (
          <div className="aspect-video w-full bg-ink">
            <iframe
              src={business.embedUrl}
              title={business.brand}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <ImagePlaceholder
            src={business.image}
            alt={business.brand}
            aspect="video"
            fit={isLogoCard ? "contain" : "cover"}
            className={`transition-transform duration-700 group-hover:scale-[1.02] ${
              business.id === "bmi"
                ? "bg-black p-0"
                : isLogoCard
                  ? "bg-white p-10 md:p-14"
                  : ""
            }`}
          />
        )}
        <div className="absolute left-5 top-5 rounded-full border border-champagne/30 bg-cream/90 px-4 py-2 text-[10px] font-medium uppercase tracking-widest text-champagne backdrop-blur">
          {business.role}
        </div>
      </div>

      <div className="flex min-h-[430px] flex-col p-7 md:p-8">
        <h3 className="font-display text-3xl font-medium leading-tight text-ink">
          {business.brand}
        </h3>
        <p className="mt-3 text-base font-medium text-champagne">
          {business.title}
        </p>
        <p className="mt-5 text-sm leading-relaxed text-stone md:text-base">
          {business.description}
        </p>

        {business.items.length > 0 ? (
          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-widest text-ink/70">
              {business.itemsLabel}
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {business.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-stone"
                >
                  <span className="mt-2 h-px w-3 shrink-0 bg-champagne" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:gap-4">
          <a
            href={business.primaryButton.href}
            target={business.primaryButton.href.startsWith("http") ? "_blank" : undefined}
            rel={business.primaryButton.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="btn-primary text-center"
          >
            {business.primaryButton.label}
          </a>
          {business.secondaryButton ? (
            <a
              href={business.secondaryButton.href}
              target={
                business.secondaryButton.href.startsWith("#")
                  ? undefined
                  : "_blank"
              }
              rel={
                business.secondaryButton.href.startsWith("#")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="btn-outline text-center"
            >
              {business.secondaryButton.label}
            </a>
          ) : business.externalUrl ? (
            <a
              href={business.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-center"
            >
              外部链接
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
