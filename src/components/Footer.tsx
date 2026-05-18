import { site } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-mist/80 bg-ink px-6 py-10 text-cream md:px-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="font-display text-xl tracking-wide">{site.name}</p>
        <p className="text-xs uppercase tracking-widest text-cream/60">
          © Hannah Zhang
        </p>
      </div>
    </footer>
  );
}
