import data from "./sprites.json";

/** Each link selects one of the 16×16 sprites drawn by Atlas v1. */
export const pictures = {
  atlas: { sprite: "slime", caption: "A crowned slime" },
  design: { sprite: "wizard", caption: "A wizard" },
  rubrics: { sprite: "key", caption: "A key" },
  data: { sprite: "chest", caption: "A treasure chest" },
  test: { sprite: "bot", caption: "A little robot" },
  agenai: { sprite: "rocket", caption: "A rocket" },
  work: { sprite: "penguin", caption: "A penguin" },
  sdk: { sprite: "robot", caption: "A robot" },
  rules: { sprite: "book", caption: "A book" },
  tv: { sprite: "lantern", caption: "A lantern" },
} satisfies Record<string, { sprite: keyof typeof data; caption: string }>;

export type PictureId = keyof typeof pictures;

export const pictureIds = Object.keys(pictures) as PictureId[];

export function pixelsFor(id: PictureId): Uint8Array {
  return Uint8Array.from(atob(data[pictures[id].sprite]), (c) =>
    c.charCodeAt(0),
  );
}
