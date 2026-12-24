export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const photos = {
  ceesThumbsUp: {
    src: "/images/cees-thumbsup.avif",
    width: 1204,
    height: 1599,
    alt: "Cees on a ladder beside a stone wall, giving a thumbs up",
    caption: "Cees, stone cladding",
  },
  ceesWorking: {
    src: "/images/cees-working.avif",
    width: 1204,
    height: 1599,
    alt: "Cees laying stone cladding on a chimney",
    caption: "Cees, on site",
  },
  boulderPlacing: {
    src: "/images/boulder-placing.avif",
    width: 768,
    height: 1024,
    alt: "A large boulder slung from an excavator being guided into a boulder wall",
    caption: "Placing a boulder",
  },
  boulderSteps: {
    src: "/images/boulder-steps.avif",
    width: 1024,
    height: 768,
    alt: "Large stone steps beside a river stone channel in a garden",
    caption: "Stone steps and dry creek bed",
  },
  brickPaving: {
    src: "/images/brick-paving.avif",
    width: 819,
    height: 1024,
    alt: "Old brick paving between rows of wooden chairs, with flowers at the end",
    caption: "Brick paving",
  },
  stoneCladding: {
    src: "/images/stone-cladding.avif",
    width: 771,
    height: 1024,
    alt: "A tall indoor chimney clad in natural stone, with a man on a ladder",
    caption: "Stone cladding, chimney",
  },
  stoneWall: {
    src: "/images/stone-wall.avif",
    width: 734,
    height: 1024,
    alt: "A wide indoor wall clad in natural stone, with Cees on a ladder at its edge",
    caption: "Stone cladding, full wall",
  },
  boulderWall: {
    src: "/images/boulder-wall.avif",
    width: 768,
    height: 1024,
    alt: "A curved boulder wall being built, with drainage gravel behind it and a loader in the yard",
    caption: "Boulder wall, in progress",
  },
  crazyPavingBluestone: {
    src: "/images/crazy-paving-bluestone.avif",
    width: 682,
    height: 1024,
    alt: "Grey crazy paving path with a fern in front",
    caption: "Crazy paving, detail",
  },
  crazyPavingPath: {
    src: "/images/crazy-paving-path.avif",
    width: 1024,
    height: 682,
    alt: "Warm toned crazy paving path beside timber posts",
    caption: "Crazy paving, path",
  },
} satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;
