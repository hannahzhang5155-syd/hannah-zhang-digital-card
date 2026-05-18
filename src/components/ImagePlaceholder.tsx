import { useState } from "react";

type Props = {
  src?: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  aspect?: "square" | "video" | "portrait" | "wide";
  fit?: "cover" | "contain";
  cover?: boolean;
};

const aspectClass = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[16/10]",
};

export default function ImagePlaceholder({
  src,
  alt,
  className = "",
  imageClassName = "",
  aspect = "wide",
  fit = "cover",
  cover = false,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed || !loaded;

  return (
    <div
      className={`relative overflow-hidden bg-mist/50 ${
        cover ? "h-full w-full" : aspectClass[aspect]
      } ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full ${
            fit === "contain" ? "object-contain" : "object-cover"
          } transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imageClassName}`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      ) : null}
      {showPlaceholder ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-mist/40 to-champagne-light/20">
          <span className="font-display text-2xl text-champagne/60 md:text-3xl">
            HZ
          </span>
          <span className="text-[10px] uppercase tracking-widest text-stone/50">
            Image placeholder
          </span>
        </div>
      ) : null}
    </div>
  );
}
