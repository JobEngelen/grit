import type { Metadata } from "next";
import Image from "next/image";
import {
  PiArrowRightLight,
  PiCalendarBlankLight,
  PiIdentificationCardLight,
  PiMapPinLight,
} from "react-icons/pi";
import FilmImage from "../components/FilmImage";
import { EnquireButton } from "../components/EnquiryContext";
import { rv } from "../reveal";
import { breadcrumbJsonLd, buildMetadata } from "../seo";
import { site } from "../site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "GRIT Landscapes is a small natural stonework and landscaping business run by Cees in Anglesea and around. Founded in 2019.",
  path: "/about",
  ogImage: {
    url: "/images/cees-working.png",
    alt: "Cees laying natural stone cladding on a chimney",
  },
});

export default function About() {
  return (
    <main className="px-6 pt-[6vh] pb-20 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ),
        }}
      />
      <p style={rv(2)} className="reveal label text-ink-muted">
        01 About
      </p>

      <div className="mt-6 grid gap-12 md:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            style={rv(3)}
            className="reveal max-w-[36rem] text-2xl leading-[1.2] indent-8 sm:indent-16 md:text-[2.1rem]"
          >
            GRIT Landscapes is a small stonework and landscaping business
            based in {site.area}.
          </p>
          <div className="mt-8 max-w-[30rem] space-y-4 text-lg leading-snug">
            <p style={rv(4)} className="reveal">
              Cees works with natural stone: sandstone, granite, bluestone and
              local fieldstone. Most work is walls, cladding and paving for
              homes and gardens.
            </p>
            <p style={rv(5)} className="reveal">
              Every job starts with a site visit. Stone is chosen for the
              setting, laid by hand and finished to last without much upkeep.
            </p>
            <p style={rv(6)} className="reveal">
              The business stays small on purpose, so the person who quotes
              the job is the person who builds it.
            </p>
          </div>

          <dl
            style={rv(7)}
            className="reveal label mt-12 grid max-w-[30rem] grid-cols-[8rem_1fr] border-t border-rule text-ink-muted"
          >
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiCalendarBlankLight className="size-3.5" aria-hidden />
              <span>Founded</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">2019</dd>
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiMapPinLight className="size-3.5" aria-hidden />
              <span>Area</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">{site.area}</dd>
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiIdentificationCardLight className="size-3.5" aria-hidden />
              <span>ABN</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">{site.abn}</dd>
          </dl>

          <EnquireButton
            style={rv(8)}
            className="reveal link mt-10 inline-flex items-center gap-2 text-lg"
          >
            <span>Start your project</span>
            <PiArrowRightLight className="size-4" aria-hidden />
          </EnquireButton>
        </div>

        <div className="grid grid-cols-[1fr_0.6fr] items-end gap-4">
          <figure>
            <div style={rv(4)} className="reveal-image relative aspect-[3/4]">
              <Image
                src="/images/cees-working.png"
                alt="Cees laying stone cladding on a chimney"
                fill
                sizes="(min-width: 768px) 30vw, 60vw"
                className="object-cover"
              />
            </div>
            <figcaption style={rv(6)} className="reveal label mt-2 text-ink-muted">
              Cees, on site
            </figcaption>
          </figure>
          <figure>
            <FilmImage
              src="/images/grit-ig-2.jpg"
              alt="Coastal garden with palms and ferns"
              variant="sepia"
              sizes="(min-width: 768px) 18vw, 40vw"
              style={rv(5)}
              className="reveal-image aspect-[2/3]"
            />
            <figcaption style={rv(7)} className="reveal label mt-2 text-ink-muted">
              Coastal garden, Anglesea
            </figcaption>
          </figure>
        </div>
      </div>
    </main>
  );
}
