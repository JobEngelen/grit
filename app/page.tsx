import type { Metadata } from "next";
import {
  PiArrowRightLight,
  PiArrowUpRightLight,
  PiEnvelopeSimpleLight,
  PiInstagramLogoLight,
  PiMapPinLight,
  PiPhoneLight,
} from "react-icons/pi";
import { EnquireButton } from "./components/EnquiryContext";
import FilmImage from "./components/FilmImage";
import { TransitionLink } from "./components/PageTransition";
import { photos } from "./photos";
import { rv } from "./reveal";
import { buildMetadata, seoConfig } from "./seo";
import { idea, intro, site } from "./site";

export const metadata: Metadata = buildMetadata({
  description: seoConfig.defaultDescription,
  path: "/",
});

const arrowClass =
  "size-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink";

export default function Home() {
  return (
    <main className="grid min-h-[calc(100dvh-var(--header-height))] px-5 pb-8 md:grid-cols-[1.15fr_1fr] md:gap-12 md:px-10 md:pb-10">
      <section className="flex min-h-0 flex-col justify-between gap-10">
        <div className="pt-4 md:pt-[4vh]">
          <h1 className="sr-only">{site.name}</h1>
          <p
            style={rv(2)}
            className="reveal max-w-[44rem] text-2xl leading-[1.2] indent-8 sm:indent-16 md:text-[2.1rem]"
          >
            {intro.who} {intro.what}
          </p>
          <div
            style={rv(3)}
            className="reveal mt-6 max-w-[36rem] text-base leading-snug text-ink-muted"
          >
            <h2 className="text-ink italic">{idea.title}</h2>
            <p className="mt-1">{idea.text}</p>
          </div>
        </div>

        <nav aria-label="Pages">
          <ol className="text-xl md:text-2xl">
            <li style={rv(4)} className="reveal border-y border-rule">
              <TransitionLink
                href="/about"
                className="group flex items-baseline justify-between py-2.5"
              >
                <span className="flex items-baseline gap-6">
                  <span className="label text-ink-muted">01</span>
                  <span className="group-hover:italic">About</span>
                </span>
                <PiArrowUpRightLight className={arrowClass} aria-hidden />
              </TransitionLink>
            </li>
            <li style={rv(5)} className="reveal border-b border-rule">
              <TransitionLink
                href="/specialities"
                className="group flex items-baseline justify-between py-2.5"
              >
                <span className="flex items-baseline gap-6">
                  <span className="label text-ink-muted">02</span>
                  <span className="group-hover:italic">Specialities</span>
                </span>
                <PiArrowUpRightLight className={arrowClass} aria-hidden />
              </TransitionLink>
            </li>
            <li style={rv(6)} className="reveal border-b border-rule">
              <EnquireButton className="group flex w-full items-baseline justify-between py-2.5">
                <span className="flex items-baseline gap-6">
                  <span className="label text-ink-muted">03</span>
                  <span className="group-hover:italic">Enquire</span>
                </span>
                <PiArrowUpRightLight className={arrowClass} aria-hidden />
              </EnquireButton>
            </li>
          </ol>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <dl
              style={rv(7)}
              className="reveal grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-[0.6875rem] tracking-[0.06em] text-ink-muted"
            >
              <dt className="inline-flex items-center gap-1.5 uppercase">
                <PiPhoneLight className="size-3.5" aria-hidden />
                <span>Phone</span>
              </dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                  {site.phone}
                </a>
              </dd>
              {site.email && (
                <>
                  <dt className="inline-flex items-center gap-1.5 uppercase">
                    <PiEnvelopeSimpleLight className="size-3.5" aria-hidden />
                    <span>Email</span>
                  </dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="hover:text-ink">
                      {site.email}
                    </a>
                  </dd>
                </>
              )}
              <dt className="inline-flex items-center gap-1.5 uppercase">
                <PiMapPinLight className="size-3.5" aria-hidden />
                <span>Area</span>
              </dt>
              <dd>{site.area}</dd>
              <dt className="inline-flex items-center gap-1.5 uppercase">
                <PiInstagramLogoLight className="size-3.5" aria-hidden />
                <span>Instagram</span>
              </dt>
              <dd>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink"
                >
                  @{new URL(site.instagram).pathname.replaceAll("/", "")}
                </a>
              </dd>
            </dl>
            <EnquireButton
              style={rv(8)}
              className="reveal link inline-flex items-center gap-2 text-lg"
            >
              <span>Start your project</span>
              <PiArrowRightLight className="size-4" aria-hidden />
            </EnquireButton>
          </div>
        </nav>
      </section>

      <section
        aria-label="Photos"
        className="grid min-h-0 grid-cols-[1fr_0.45fr] gap-3 pt-8 md:grid-cols-[1fr_0.42fr] md:gap-4 md:pt-[4vh]"
      >
        <figure className="flex min-h-0 flex-col">
          <FilmImage
            photo="ceesThumbsUp"
            variant="plain"
            preload
            sizes="(min-width: 768px) 35vw, 65vw"
            style={rv(3)}
            className="reveal-image aspect-[3/4] min-h-0 md:aspect-auto md:flex-1"
          />
          <figcaption style={rv(6)} className="reveal label mt-2 text-ink-muted">
            {photos.ceesThumbsUp.caption}
          </figcaption>
        </figure>
        <figure className="flex flex-col self-end">
          <FilmImage
            photo="boulderSteps"
            variant="mono"
            sizes="(min-width: 768px) 15vw, 35vw"
            style={rv(6)}
            className="reveal-image aspect-[3/4]"
          />
          <figcaption style={rv(8)} className="reveal label mt-2 text-ink-muted">
            {photos.boulderSteps.caption}
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
