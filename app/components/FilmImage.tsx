"use client";

import Image from "next/image";
import { photos, type PhotoId } from "../photos";
import { useLightbox } from "./Lightbox";

/**
 * A photo that opens in the lightbox. Toned variants turn to colour on hover.
 * "plain" shows the photo as shot, without film treatment.
 */
export default function FilmImage({
  photo,
  variant = "mono",
  sizes = "(min-width: 768px) 40vw, 100vw",
  preload,
  className = "",
  style,
}: {
  photo: PhotoId;
  variant?: "mono" | "sepia" | "color" | "plain";
  sizes?: string;
  preload?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { openFrom } = useLightbox();
  const { src, alt } = photos[photo];

  return (
    <button
      type="button"
      data-lightbox={photo}
      aria-haspopup="dialog"
      aria-label={`View photo: ${alt}`}
      onClick={(e) => openFrom(e.currentTarget)}
      className={`film relative block w-full cursor-pointer overflow-hidden bg-ink/10 ${className}`}
      style={style}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${variant === "plain" ? "" : `film-${variant}`}`}
      />
      {variant !== "plain" && (
        <>
          {/* Lifts the blacks slightly, like faded print stock. */}
          <span className="film-fade absolute inset-0 bg-paper/12 mix-blend-screen" />
          <span className="grain" />
        </>
      )}
    </button>
  );
}
