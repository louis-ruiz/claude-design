import { MIME_TYPES } from "@excalidraw/common";

export type StickerId = "star" | "heart" | "smile" | "check" | "idea" | "fire";

export type Sticker = {
  id: StickerId;
  /** SVG source, hand-drawn look (irregular paths, thick rounded stroke) */
  svg: string;
};

const INK = "#1e1e1e";

const svg = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const STICKERS: readonly Sticker[] = [
  {
    id: "star",
    svg: svg(
      `<path d="M50 7 L61 36 L93 38 L68 58 L77 89 L50 71 L23 89 L32 58 L7 38 L39 36 Z" fill="#ffd43b"/>` +
        `<path d="M44 24 L50 17" stroke="#fff" stroke-width="4"/>`,
    ),
  },
  {
    id: "heart",
    svg: svg(
      `<path d="M50 90 C19 67 7 48 11 31 C15 15 38 11 50 29 C63 11 85 16 89 33 C93 49 80 67 50 90 Z" fill="#ff6b6b"/>` +
        `<path d="M23 31 Q27 22 36 22" stroke="#fff" stroke-width="4"/>`,
    ),
  },
  {
    id: "smile",
    svg: svg(
      `<path d="M50 8 C74 7 93 26 92 51 C91 76 72 93 48 92 C24 91 7 72 8 48 C9 26 27 9 50 8 Z" fill="#ffd43b"/>` +
        `<ellipse cx="35" cy="41" rx="4" ry="6" fill="${INK}"/>` +
        `<ellipse cx="65" cy="41" rx="4" ry="6" fill="${INK}"/>` +
        `<path d="M27 60 Q50 85 73 60"/>` +
        `<path d="M20 58 L26 56 M80 58 L74 56" stroke="#ff8787" stroke-width="3"/>`,
    ),
  },
  {
    id: "check",
    svg: svg(
      `<path d="M50 8 C75 8 92 27 92 51 C92 75 74 92 49 92 C25 92 8 74 8 49 C8 26 26 8 50 8 Z" fill="#69db7c"/>` +
        `<path d="M27 52 L43 69 L74 31" stroke-width="9"/>`,
    ),
  },
  {
    id: "idea",
    svg: svg(
      `<path d="M50 10 C28 10 18 28 24 46 C27 55 36 60 36 70 L64 70 C64 60 73 55 76 46 C82 28 72 10 50 10 Z" fill="#ffe066"/>` +
        `<path d="M38 70 L38 82 Q50 88 62 82 L62 70 Z" fill="#ced4da"/>` +
        `<path d="M43 91 Q50 95 57 91"/>` +
        `<path d="M42 52 L50 41 L58 52"/>` +
        `<path d="M7 20 L14 25 M93 20 L86 25 M3 44 L11 44 M97 44 L89 44"/>`,
    ),
  },
  {
    id: "fire",
    svg: svg(
      `<path d="M52 5 C58 28 83 38 81 62 C79 82 65 94 50 94 C34 94 19 82 19 64 C19 50 30 44 34 29 C40 38 42 42 46 44 C50 32 47 18 52 5 Z" fill="#ff922b"/>` +
        `<path d="M50 92 C40 92 34 85 36 76 C38 66 46 62 48 54 C56 62 65 68 65 78 C65 87 58 92 50 92 Z" fill="#ffd43b" stroke-width="3"/>`,
    ),
  },
];

export const stickerToFile = (sticker: Sticker) =>
  new File([sticker.svg], `sticker-${sticker.id}.svg`, {
    type: MIME_TYPES.svg,
  });
