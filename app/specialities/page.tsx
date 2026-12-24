import type { Metadata } from "next";
import {
  PiArrowRightLight,
  PiArrowUpRightLight,
  PiInstagramLogoLight,
  PiMountainsLight,
  PiPlantLight,
  PiStackSimpleLight,
  PiStairsLight,
  PiWallLight,
} from "react-icons/pi";
import FilmImage from "../components/FilmImage";
import { EnquireButton } from "../components/EnquiryContext";
import { rv } from "../reveal";
import { breadcrumbJsonLd, buildMetadata } from "../seo";
import { site, specialities } from "../site";

export const metadata: Metadata = buildMetadata({
  title: "Specialities",
  description:
    "Stone cladding, dry stone walls, retaining walls, natural stone paving and steps, and garden landscaping in Anglesea and around.",
  path: "/specialities",
  ogImage: {
    url: "/images/grit-ig-1.jpg",
    alt: "Natural stone steps and rock channel built by GRIT Landscapes",
  },
});

const specialityIcons = [
  PiWallLight,
  PiStackSimpleLight,
  PiMountainsLight,
  PiStairsLight,
  PiPlantLight,
];

export default function Specialities() {
  return (
    <main className="px-6 pt-[6vh] pb-20 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Specialities", path: "/specialities" },
            ]),
          ),
        }}
      />
      <p style={rv(2)} className="reveal label text-ink-muted">
        02 Specialities
      </p>

      <div className="mt-6 grid gap-12 md:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            style={rv(3)}
            className="reveal max-w-[36rem] text-2xl leading-[1.2] indent-8 sm:indent-16 md:text-[2.1rem]"
          >
            Five areas of work. Most projects combine two or three.
          </p>

          <ol className="mt-10">
            {specialities.map((s, i) => {
              const Icon = specialityIcons[i] ?? PiWallLight;
              return (
                <li
                  key={s.title}
                  style={rv(4 + i)}
                  className={`reveal grid grid-cols-1 gap-y-1 border-b border-rule py-4 md:grid-cols-[14rem_1fr] ${
                    i === 0 ? "border-t" : ""
                  }`}
                >
                  <h2 className="inline-flex items-center gap-2 text-xl md:text-2xl">
                    <Icon className="size-4 shrink-0 text-ink-muted" aria-hidden />
                    <span>{s.title}</span>
                  </h2>
                  <p className="text-ink-muted md:pt-1.5">
                    {s.text}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <EnquireButton
              style={rv(4 + specialities.length)}
              className="reveal link inline-flex items-center gap-2 text-lg"
            >
              <span>Start your project</span>
              <PiArrowRightLight className="size-4" aria-hidden />
            </EnquireButton>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              style={rv(5 + specialities.length)}
              className="reveal link inline-flex items-center gap-2 text-lg text-ink-muted hover:text-ink"
            >
              <PiInstagramLogoLight className="size-4" aria-hidden />
              <span>See our work on Instagram</span>
              <PiArrowUpRightLight className="size-4" aria-hidden />
            </a>
          </div>
        </div>

        <div className="grid content-start gap-4">
          <figure>
            <FilmImage
              src="/images/grit-ig-1.jpg"
              alt="Natural stone steps and rock channel in a garden bed"
              variant="color"
              sizes="(min-width: 768px) 40vw, 100vw"
              style={rv(4)}
              className="reveal-image h-[calc(100dvh-8rem)] md:h-auto md:aspect-[4/3]"
            />
            <figcaption style={rv(6)} className="reveal label mt-2 text-ink-muted">
              Stone steps and drainage, Anglesea
            </figcaption>
          </figure>
          <figure className="w-3/5 justify-self-end">
            <FilmImage
              src="/images/grit-ig-2.jpg"
              alt="Coastal garden with palms and ferns"
              variant="color"
              sizes="(min-width: 768px) 24vw, 60vw"
              style={rv(6)}
              className="reveal-image aspect-[4/3]"
            />
            <figcaption style={rv(8)} className="reveal label mt-2 text-ink-muted">
              Garden landscaping, coast
            </figcaption>
          </figure>
        </div>
      </div>
    </main>
  );
}
