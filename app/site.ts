export const site = {
  name: "Engelen Stonemasonry & Aquascapes",
  shortName: "Engelen",
  phone: "0477 652 286",
  // Contact rows for email stay hidden until a real address is filled in.
  email: "",
  area: "Surf Coast and Bellarine",
  license: "462437C",
  instagram: "https://www.instagram.com/grit_landscapes/",
};

export const intro = {
  who: "I'm Cees, a stonemason and aquascaper based in Anglesea, working across the Surf Coast and Bellarine.",
  what: "I build things out of rock, brick, and moving water that actually belong in the place you live.",
  why: "Most outdoor jobs feel a bit flat because everything gets boxed in with grey sleepers and plain concrete. Stone and water do the opposite. They settle into the bush, weather in over the years, and turn a steep block or a blank yard into the spot everyone naturally hangs out.",
  how: "If you've got a half-formed idea, a tricky slope, or just want to build something a bit different, I love working through it with you from scratch.",
};

export const idea = {
  title: "Got an idea?",
  text: "You don't need full architectural plans to get started. Send through a few photos of your yard, or invite me over for a walk around the block, and we can figure out what's possible and build something cool.",
};

export type Speciality = {
  title: string;
  text: string;
  /** Left out of the enquiry form, where it would not make sense as a choice. */
  extra?: boolean;
};

export type SpecialityGroup = {
  id: "stonemasonry" | "paving" | "aquascapes";
  title: string;
  intro: string;
  items: Speciality[];
};

export const specialityGroups: SpecialityGroup[] = [
  {
    id: "stonemasonry",
    title: "Stonemasonry",
    intro:
      "I build walls and structures by hand using natural stone, big boulders, and salvaged materials that hold up for generations.",
    items: [
      {
        title: "Traditional rock walls",
        text: "Hand-picked, hand-shaped stone laid the old way, with tight joints and proper character.",
      },
      {
        title: "Large boulder retaining walls",
        text: "Heavy-duty rock walls for sloping blocks that do the structural work without looking like an ugly retaining wall.",
      },
      {
        title: "Dry stack retaining walls",
        text: "No mortar, just stone locked tightly together by hand. They drain naturally and look like they've been sitting there for fifty years.",
      },
      {
        title: "Stone cladding with mortar joints",
        text: "Real stone laid with traditional mortar for house facades, feature walls, and indoor or outdoor fireplaces.",
      },
      {
        title: "Recycled concrete walls",
        text: "Broken-up old concrete stacked into rugged retaining walls. Tough, sustainable, and way more interesting than sending it to landfill.",
      },
      {
        title: "The extra details",
        text: "Fire pits, built-in stone seating, entry pillars, solid rock steps, and stone surrounds for outdoor kitchens.",
        extra: true,
      },
    ],
  },
  {
    id: "paving",
    title: "Paving",
    intro:
      "Good paving changes how a place feels under bare feet. I lay natural stone and old brick in patterns that have a bit of life and texture to them.",
    items: [
      {
        title: "Crazy paving",
        text: "Irregular pieces of natural stone cut and fitted by hand like a giant puzzle. No two patios ever look the same.",
      },
      {
        title: "Filletti",
        text: "Slim, narrow strips of stone laid in clean running lines. Subtle, coastal, and great for courtyards, paths, and pool edges.",
      },
      {
        title: "Reclaimed brick patterns",
        text: "Old reds and salvaged bricks laid in herringbone, basketweave, or classic bond. Instant warmth and history from day one.",
      },
      {
        title: "Also worth considering",
        text: "Bluestone cobblestones, French-pattern flagstone, stepping stones through gravel or native groundcovers, and stone pool coping.",
        extra: true,
      },
    ],
  },
  {
    id: "aquascapes",
    title: "Aquascapes",
    intro:
      "Water brings a yard to life faster than anything else. The sound of a creek from the deck, birds dropping in for a drink, or jumping into clear water without the smell of chlorine. I build natural water features using rock, river stone, and living plant filtration.",
    items: [
      {
        title: "Swimming ponds",
        text: "Natural recreation ponds you can actually swim in, kept clear by wetland filtration and aquatic plants instead of harsh pool chemicals.",
      },
      {
        title: "Fish ponds",
        text: "Balanced ponds built for koi or native fish, with rocky ledges, shade, and clean moving water.",
      },
      {
        title: "Waterfalls & pondless waterfalls",
        text: "Custom rock waterfalls built to sound like a real bush creek. Go pondless if you want all the sound and rockwork without open standing water.",
      },
      {
        title: "Streams & dry creek beds",
        text: "Rock-lined streams winding down a slope, or dry creeks that handle heavy coastal rain and look natural year-round.",
      },
      {
        title: "Fountains",
        text: "Bubbling boulders, drilled basalt columns, and stone bowls for smaller courtyards and front entries.",
      },
    ],
  },
];
