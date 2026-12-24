import type { Metadata } from "next";
import {
  PiArrowRightLight,
  PiIdentificationCardLight,
  PiMapPinLight,
  PiPhoneLight,
} from "react-icons/pi";
import FilmImage from "../components/FilmImage";
import { EnquireButton } from "../components/EnquiryContext";
import { photos } from "../photos";
import { rv } from "../reveal";
import { breadcrumbJsonLd, buildMetadata } from "../seo";
import { idea, intro, site } from "../site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Cees is a stonemason and aquascaper based in Anglesea, working across the Surf Coast and Bellarine in rock, brick and moving water.",
  path: "/about",
});

export default function About() {
  return (
    <main className="px-6 pt-[4vh] pb-20 md:px-10">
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
      <h1 style={rv(2)} className="reveal label text-ink-muted">
        01 About
      </h1>

      <div className="mt-6 grid gap-12 md:grid-cols-[1.15fr_1fr]">
        <div>
          <p
            style={rv(3)}
            className="reveal max-w-[36rem] text-2xl leading-[1.2] indent-8 sm:indent-16 md:text-[2.1rem]"
          >
            {intro.who}
          </p>
          <div className="mt-8 max-w-[30rem] space-y-4 text-lg leading-snug">
            <p style={rv(4)} className="reveal">
              {intro.what}
            </p>
            <p style={rv(5)} className="reveal">
              {intro.why}
            </p>
            <p style={rv(6)} className="reveal">
              {intro.how}
            </p>
          </div>

          <dl
            style={rv(7)}
            className="reveal label mt-12 grid max-w-[30rem] grid-cols-[8rem_1fr] border-t border-rule text-ink-muted"
          >
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiMapPinLight className="size-3.5" aria-hidden />
              <span>Area</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">{site.area}</dd>
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiPhoneLight className="size-3.5" aria-hidden />
              <span>Phone</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </dd>
            <dt className="inline-flex items-center gap-1.5 border-b border-rule py-2">
              <PiIdentificationCardLight className="size-3.5" aria-hidden />
              <span>License No.</span>
            </dt>
            <dd className="border-b border-rule py-2 text-ink">{site.license}</dd>
          </dl>

          <div style={rv(8)} className="reveal mt-12 max-w-[30rem]">
            <h2 className="text-xl md:text-2xl">{idea.title}</h2>
            <p className="mt-2 leading-snug text-ink-muted">{idea.text}</p>
            <EnquireButton className="link mt-6 inline-flex items-center gap-2 text-lg">
              <span>Start your project</span>
              <PiArrowRightLight className="size-4" aria-hidden />
            </EnquireButton>
          </div>
        </div>

        <div className="grid grid-cols-[1fr_0.6fr] content-start items-end gap-4">
          <figure>
            <FilmImage
              photo="ceesWorking"
              variant="plain"
              preload
              sizes="(min-width: 768px) 30vw, 60vw"
              style={rv(4)}
              className="reveal-image aspect-[3/4]"
            />
            <figcaption style={rv(6)} className="reveal label mt-2 text-ink-muted">
              {photos.ceesWorking.caption}
            </figcaption>
          </figure>
          <figure>
            <FilmImage
              photo="boulderPlacing"
              variant="mono"
              sizes="(min-width: 768px) 18vw, 40vw"
              style={rv(5)}
              className="reveal-image aspect-[2/3]"
            />
            <figcaption style={rv(7)} className="reveal label mt-2 text-ink-muted">
              {photos.boulderPlacing.caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </main>
  );
}
