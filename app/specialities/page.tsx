import type { Metadata } from "next";
import type { IconType } from "react-icons";
import {
  PiArrowRightLight,
  PiArrowUpRightLight,
  PiDropLight,
  PiFireLight,
  PiFishLight,
  PiGridFourLight,
  PiHammerLight,
  PiInstagramLogoLight,
  PiMountainsLight,
  PiPathLight,
  PiPersonSimpleSwimLight,
  PiPuzzlePieceLight,
  PiRecycleLight,
  PiRowsLight,
  PiStackSimpleLight,
  PiWallLight,
  PiWaveSineLight,
  PiWavesLight,
} from "react-icons/pi";
import FilmImage from "../components/FilmImage";
import { EnquireButton } from "../components/EnquiryContext";
import { photos, type PhotoId } from "../photos";
import { rv } from "../reveal";
import { breadcrumbJsonLd, buildMetadata } from "../seo";
import { idea, site, specialityGroups, type SpecialityGroup } from "../site";

export const metadata: Metadata = buildMetadata({
  title: "Specialities",
  description:
    "Rock walls, boulder and dry stack retaining walls, stone cladding, crazy paving, reclaimed brick, swimming ponds, waterfalls and creek beds on the Surf Coast and Bellarine.",
  path: "/specialities",
});

const icons: Record<SpecialityGroup["id"], IconType[]> = {
  stonemasonry: [
    PiHammerLight,
    PiMountainsLight,
    PiStackSimpleLight,
    PiWallLight,
    PiRecycleLight,
    PiFireLight,
  ],
  paving: [PiPuzzlePieceLight, PiRowsLight, PiGridFourLight, PiPathLight],
  aquascapes: [
    PiPersonSimpleSwimLight,
    PiFishLight,
    PiWavesLight,
    PiWaveSineLight,
    PiDropLight,
  ],
};

// Photos sit in a two column grid. A photo with "phone" set takes a full row and
// the full screen height on phones. "wide" keeps it across both columns on desktop.
const groupPhotos: Record<
  SpecialityGroup["id"],
  { id: PhotoId; aspect: string; phone?: "full"; wide?: boolean }[]
> = {
  stonemasonry: [
    { id: "boulderPlacing", aspect: "md:aspect-[4/5]", phone: "full" },
    { id: "stoneWall", aspect: "aspect-[4/5]" },
    { id: "stoneCladding", aspect: "aspect-[4/5]" },
    { id: "boulderWall", aspect: "md:aspect-[4/5]", phone: "full" },
  ],
  paving: [
    { id: "crazyPavingPath", aspect: "md:aspect-[3/2]", phone: "full", wide: true },
    { id: "brickPaving", aspect: "aspect-[4/5]" },
    { id: "crazyPavingBluestone", aspect: "aspect-[4/5]" },
  ],
  aquascapes: [
    { id: "boulderSteps", aspect: "md:aspect-[4/3]", phone: "full", wide: true },
  ],
};

export default function Specialities() {
  return (
    <main className="px-6 pt-[4vh] pb-20 md:px-10">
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
      <h1 style={rv(2)} className="reveal label text-ink-muted">
        02 Specialities
      </h1>

      <div className="mt-6 space-y-20 md:space-y-28">
        {specialityGroups.map((group) => {
          return (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-title`}
              className="grid gap-10 md:grid-cols-[1.15fr_1fr] md:gap-12"
            >
              <div>
                <h2
                  id={`${group.id}-title`}
                  style={rv(3)}
                  className="reveal text-3xl leading-[1.2] md:text-[2.6rem]"
                >
                  {group.title}
                </h2>
                <p
                  style={rv(4)}
                  className="reveal mt-3 max-w-[36rem] text-lg leading-snug md:text-xl"
                >
                  {group.intro}
                </p>

                <ul className="mt-8">
                  {group.items.map((item, i) => {
                    const Icon = icons[group.id][i] ?? PiWallLight;
                    return (
                      <li
                        key={item.title}
                        style={rv(5 + i)}
                        className="reveal grid gap-x-6 gap-y-1 border-b border-rule py-4 first:border-t lg:grid-cols-[15rem_1fr]"
                      >
                        <h3 className="flex items-start gap-2.5 text-xl leading-tight">
                          <Icon className="mt-1 size-4 shrink-0 text-ink-muted" aria-hidden />
                          <span>{item.title}</span>
                        </h3>
                        <p className="leading-snug text-ink-muted lg:pt-0.5">{item.text}</p>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="grid grid-cols-2 content-start gap-4">
                {groupPhotos[group.id].map(({ id, aspect, phone, wide }, i) => (
                  <figure
                    key={id}
                    className={
                      wide ? "col-span-2" : phone ? "col-span-2 md:col-span-1" : ""
                    }
                  >
                    <FilmImage
                      photo={id}
                      variant="color"
                      preload={group === specialityGroups[0] && i === 0}
                      sizes={`(min-width: 768px) ${wide ? "40vw" : "20vw"}, ${
                        phone ? "100vw" : "45vw"
                      }`}
                      style={rv(4 + i)}
                      className={`reveal-image ${aspect} ${
                        phone ? "h-[calc(100dvh-8rem)] md:h-auto" : ""
                      }`}
                    />
                    <figcaption
                      style={rv(6 + i)}
                      className="reveal label mt-2 text-ink-muted"
                    >
                      {photos[id].caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        <section className="max-w-[36rem]">
          <h2 className="text-3xl leading-[1.2] md:text-[2.6rem]">{idea.title}</h2>
          <p className="mt-3 text-lg leading-snug md:text-xl">{idea.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <EnquireButton className="link inline-flex items-center gap-2 text-lg">
              <span>Start your project</span>
              <PiArrowRightLight className="size-4" aria-hidden />
            </EnquireButton>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-2 text-lg text-ink-muted hover:text-ink"
            >
              <PiInstagramLogoLight className="size-4" aria-hidden />
              <span>See our work on Instagram</span>
              <PiArrowUpRightLight className="size-4" aria-hidden />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
