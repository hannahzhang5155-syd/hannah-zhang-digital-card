import { about, site } from "../data/content";
import ImagePlaceholder from "./ImagePlaceholder";

export default function About() {
  return (
    <section id="about" className="border-t border-mist/80 bg-white/40">
      <div className="section-padding mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative animate-fade-up">
            <div className="absolute -bottom-5 -right-5 h-full w-full border border-champagne/25" />
            <ImagePlaceholder
              src={site.aboutImage}
              alt="About Hannah Zhang"
              aspect="portrait"
              className="relative shadow-soft"
            />
          </div>

          <div className="animate-fade-up-delay space-y-8">
            <div>
              <p className="section-label mb-4">Profile</p>
              <h2 className="font-display text-4xl font-medium text-ink md:text-5xl">
                {about.title}
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-stone md:text-lg">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {["Beauty", "Education", "Media"].map((item) => (
                <div
                  key={item}
                  className="border border-mist/80 bg-cream/70 p-5 text-center"
                >
                  <p className="font-display text-2xl text-champagne">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
