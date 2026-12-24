import Image from "next/image";

const filters = {
  mono: "grayscale(1) contrast(1.25) brightness(0.95)",
  sepia: "grayscale(1) sepia(0.6) contrast(1.1) brightness(0.9) saturate(0.9)",
  color: "contrast(1.04) saturate(0.95)",
};

export default function FilmImage({
  src,
  alt,
  variant = "mono",
  sizes = "(min-width: 768px) 40vw, 100vw",
  priority,
  className = "",
  style,
  position = "center",
}: {
  src: string;
  alt: string;
  variant?: keyof typeof filters;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  position?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-ink/10 ${className}`} style={style}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={{ filter: filters[variant], objectPosition: position }}
      />
      {/* Lifts the blacks slightly, like faded print stock. */}
      <div className="absolute inset-0 bg-paper/12 mix-blend-screen" />
      <div className="grain" />
    </div>
  );
}
