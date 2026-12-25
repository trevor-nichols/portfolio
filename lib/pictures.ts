import data from "./sprites.json";

/**
 * Every phrase on the page that has a picture. `sprite` is a key in
 * sprites.json: raw 16x16 RGBA pixels, base64 encoded, drawn by Atlas v1.
 */
export const pictures = {
  atlas: {
    sprite: "slime",
    caption: "Atlas, 316 million parameters, trained on one graphics card.",
  },
  rubrics: {
    sprite: "key",
    caption: "One pass or fail check per line, so reviewers agree.",
  },
  design: {
    sprite: "wizard",
    caption: "One wrong call early on changes every right answer after it.",
  },
  bots: {
    sprite: "bot",
    caption: "Same task, same rubric, up to 32 agents. Open source soon.",
  },
  data: {
    sprite: "chest",
    caption: "1,050,109 pairs, with 4,604 test sprites kept out.",
  },
  sdk: {
    sprite: "robot",
    caption: "Codex, Claude Code, Cursor, Grok Build and OpenCode.",
  },
  rules: {
    sprite: "book",
    caption: "It reads the code, then writes the AGENTS.md.",
  },
  tv: {
    sprite: "lantern",
    caption: "It looks at the screen, presses a button, and looks again.",
  },
  agenai: {
    sprite: "rocket",
    caption: "AgenAI, since January 2025.",
  },
  work: {
    sprite: "penguin",
    caption: "Senior auditor, then finance transformation manager.",
  },
} satisfies Record<string, { sprite: keyof typeof data; caption: string }>;

export type PictureId = keyof typeof pictures;

export const pictureIds = Object.keys(pictures) as PictureId[];

export function pixelsFor(id: PictureId): Uint8Array {
  return Uint8Array.from(atob(data[pictures[id].sprite]), (c) =>
    c.charCodeAt(0),
  );
}
