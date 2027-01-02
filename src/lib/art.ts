// The 3D artwork in public/images/story. Every scene has a wide version for
// desktop and a compact one for phones and tablets ("sm"). Themed scenes also
// come in light and dark; the rest already sit on a dark wall.
export interface Scene {
  alt: string;
  themed: boolean;
  // Artwork size in layout pixels: wide (1440px page), then compact (390px).
  wide: [width: number, height: number];
  compact: [width: number, height: number];
  // Strip along the bottom of the wide artwork that text has to stay out of.
  foot: number;
}

export const scenes = {
  first: {
    alt: "Early web projects hanging from the red cord, which starts at a small stethoscope",
    themed: true,
    wide: [1440, 640],
    compact: [390, 236],
    foot: 364,
  },
  game: {
    alt: "The Arcaden game screen, with a glass joystick wired into the red cord",
    themed: false,
    wide: [1440, 640],
    compact: [390, 330],
    foot: 115,
  },
  lavarage: {
    alt: "The Lavarage trading screen, with the red cord threaded through price candles",
    themed: true,
    wide: [1440, 640],
    compact: [390, 330],
    foot: 88,
  },
  talk: {
    alt: "The red cord wrapped around a glass picture frame",
    themed: false,
    wide: [1440, 640],
    compact: [390, 300],
    foot: 48,
  },
  yei: {
    alt: "The Yei Finance lending screen, with the red cord bent into a gauge",
    themed: true,
    wide: [1440, 640],
    compact: [390, 330],
    foot: 88,
  },
  clovis: {
    alt: "The red cord splitting inside a glass hub and reaching out to three chains",
    themed: false,
    wide: [1440, 640],
    compact: [390, 300],
    foot: 48,
  },
  sentinel: {
    alt: "The red cord drawing a heartbeat inside a glass monitor with a red alarm light",
    themed: false,
    wide: [1440, 640],
    compact: [390, 262],
    foot: 88,
  },
  truekredit: {
    alt: "The borrower app on a phone, ringed by 24 repayments, five of them paid",
    themed: true,
    wide: [940, 640],
    compact: [390, 366],
    foot: 88,
  },
  mapacs: {
    alt: "The MAPACS congress site on a conference badge with a red lanyard",
    themed: true,
    wide: [500, 640],
    compact: [390, 330],
    foot: 284,
  },
  ride: {
    alt: "The red cord branching off into a heartbeat and then a price chart, above a row of candlesticks",
    themed: false,
    wide: [1440, 640],
    compact: [390, 360],
    foot: 150,
  },
  hello: {
    alt: "The red cord writing the word hi and plugging into a glass T-shaped block",
    themed: false,
    wide: [1440, 640],
    compact: [390, 330],
    foot: 40,
  },
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof scenes;
