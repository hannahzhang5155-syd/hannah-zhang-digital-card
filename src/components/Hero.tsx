import { site } from "../data/content";
import ImagePlaceholder from "./ImagePlaceholder";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-champagne-light/35 via-cream to-cream"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-champagne/10 blur-3xl"
        aria-hidden
      />

      <div className="section-padding relative z-10 mx-auto grid max-w-6xl gap-14 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        <div className="animate-fade-up space-y-8 lg:space-y-10">
          <p className="section-label">Personal Brand Website</p>
          <h1 className="font-display text-5xl font-medium leading-[0.95] text-ink md:text-7xl lg:text-8xl">
            {site.name}
          </h1>
          <p className="max-w-xl text-base font-medium tracking-[0.18em] text-stone md:text-lg">
            {site.tagline}
          </p>
          <p className="max-w-lg text-lg leading-relaxed text-stone md:text-xl">
            {site.intro}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
            <a href="#work" className="btn-primary">
              了解我的品牌
            </a>
            <a href="#contact" className="btn-outline">
              联系我
            </a>
          </div>
        </div>

        <div className="animate-fade-up-delay">
          <div className="relative mx-auto max-w-[680px]">
            <div
              className="absolute -inset-4 border border-champagne/30 md:-inset-6"
              aria-hidden
            />
            <ImagePlaceholder
              src={site.heroImage}
              alt="Hannah Zhang"
              aspect="wide"
              className="min-h-[420px] w-full shadow-soft"
              imageClassName="object-[center_18%]"
            />
            <div className="absolute -bottom-16 left-8 right-8 hidden border border-mist/80 bg-cream/90 p-6 shadow-soft backdrop-blur md:block">
              <p className="font-display text-2xl text-ink">
                Beauty · Education · Brand · Media
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 animate-soft-bounce flex-col items-center gap-2 text-stone/50 transition-colors hover:text-champagne md:flex"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <span className="block h-8 w-px bg-champagne/50" />
      </a>
    </section>
  );
}
