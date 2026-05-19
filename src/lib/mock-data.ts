import type { Manga, Chapter } from "./types";

/**
 * NOAH MMS — mock dataset.
 *
 * Ported as-is from the static prototype (ui_kits/web-preview/data.js).
 * This stands in for a real API. When the backend is wired in, replace
 * the call sites of `getAllManga` / `getMangaById` / `getChapters` with
 * `fetch()` calls — the function signatures should stay stable.
 */

export const MANGA: Manga[] = [
  {
    id: "abyssal",
    title: "Abyssal Protocol",
    author: "Saito Renji",
    illustrator: "Yoru Studio",
    genres: ["Sci-Fi", "Seinen", "Mystery", "Action"],
    status: "ongoing",
    rating: 4.6,
    chapters: 42,
    lastUpdate: "Today",
    coverHue: 350,
    coverHue2: 200,
    synopsis:
      "In a world where memories are currency, one rogue archivist discovers the source of the global amnesia — and the cost of remembering.",
    progress: 0.42,
  },
  {
    id: "neon-genesis-requiem",
    title: "Neon Genesis: Requiem",
    author: "Kurosawa Akira",
    illustrator: "Tanaka Studio",
    genres: ["Action", "Sci-Fi", "Seinen", "Post-Apocalyptic", "Mecha"],
    status: "ongoing",
    rating: 4.8,
    chapters: 142,
    lastUpdate: "Oct 24, 2023",
    coverHue: 220,
    coverHue2: 30,
    synopsis:
      'In the year 2142, following the "Crimson Rain" event, humanity clings to survival within the walled megacity of Neo-Babylon. Kael, a scrapper in the lower sectors, discovers a dormant mechanical artifact that links him to the ancient past. Hunted by the ruling corporate syndicates, he must navigate a brutal world where technology and dark magic intertwine.',
    progress: 0.12,
    format: "Manga",
    statusLabel: "Publishing",
  },
  {
    id: "iron-garden",
    title: "Sovereign of the Iron Garden",
    author: "Hayami Tatsu",
    illustrator: "Kira Ono",
    genres: ["Fantasy", "Shonen"],
    status: "ongoing",
    rating: 4.4,
    chapters: 128,
    lastUpdate: "2 hours ago",
    coverHue: 130,
    coverHue2: 200,
    progress: 0.75,
    hot: true,
  },
  {
    id: "forgotten-gods",
    title: "Twilight of the Forgotten Gods",
    author: "Mori Hideki",
    illustrator: "Astral Press",
    genres: ["Fantasy", "Epic"],
    status: "completed",
    rating: 4.7,
    chapters: 96,
    lastUpdate: "Yesterday",
    coverHue: 280,
    coverHue2: 30,
    progress: 0.92,
  },
  {
    id: "blades-echo",
    title: "The Blade's Echo",
    author: "Inoue Soshi",
    illustrator: "Inoue Soshi",
    genres: ["Action", "Shonen"],
    status: "completed",
    rating: 4.2,
    chapters: 204,
    lastUpdate: "Yesterday",
    coverHue: 30,
    coverHue2: 350,
  },
  {
    id: "zero-sum-horizon",
    title: "Zero-Sum Horizon: Beyond the Veil",
    author: "Aikawa Lin",
    illustrator: "Aikawa Lin",
    genres: ["Sci-Fi", "Drama"],
    status: "ongoing",
    rating: 4.0,
    chapters: 44,
    lastUpdate: "2 days ago",
    coverHue: 260,
    coverHue2: 180,
  },
  {
    id: "singularity-point",
    title: "Singularity Point: The Final Recursion",
    author: "Yu Mei",
    illustrator: "Yu Mei",
    genres: ["Sci-Fi", "Seinen"],
    status: "ongoing",
    rating: 4.5,
    chapters: 64,
    coverHue: 195,
    coverHue2: 320,
  },
  {
    id: "black-woods",
    title: "Whispers of the Black Woods",
    author: "Endo Mio",
    illustrator: "Endo Mio",
    genres: ["Horror", "Mystery"],
    status: "ongoing",
    rating: 4.3,
    chapters: 38,
    coverHue: 90,
    coverHue2: 15,
  },
  {
    id: "obsidian-wyrm",
    title: "Chronicles of the Obsidian Wyrm",
    author: "Sato Reo",
    illustrator: "Crimson Pen",
    genres: ["Fantasy", "Epic"],
    status: "ongoing",
    rating: 4.6,
    chapters: 220,
    coverHue: 240,
    coverHue2: 0,
  },
  {
    id: "impact-frame",
    title: "Impact Frame: The Last Tournament",
    author: "Aoki Jun",
    illustrator: "Aoki Jun",
    genres: ["Shonen", "Action"],
    status: "ongoing",
    rating: 4.1,
    chapters: 102,
    coverHue: 50,
    coverHue2: 350,
  },
  {
    id: "velvet-noir",
    title: "Velvet Noir: Stained Elegance",
    author: "Hara Lila",
    illustrator: "Hara Lila",
    genres: ["Drama", "Noir"],
    status: "ongoing",
    rating: 4.8,
    chapters: 18,
    coverHue: 330,
    coverHue2: 270,
  },
];

/** Per-title chapter lists. Only the showcase title has a full list. */
const CHAPTERS: Record<string, Chapter[]> = {
  "neon-genesis-requiem": [
    { v: "latest", n: 142, sub: "The Awakening",        group: "Void Scans", date: "Oct 24, 2023", dot: "red" },
    { v: "latest", n: 141, sub: "Echoes in the Rust",   group: "Official",   date: "Oct 17, 2023", dot: "gray" },
    { v: 14,       n: 140, sub: "Descent",              group: "Void Scans", date: "Oct 10, 2023", dot: "red" },
    { v: 14,       n: 139, sub: "Blood & Gear",         group: "Void Scans", date: "Oct 03, 2023", dot: "red" },
    { v: 14,       n: 138, sub: "The Lower Sectors",    group: "Official",   date: "Sep 26, 2023", dot: "gray" },
    { v: 13,       n: 137, sub: "Crimson Rain — pt 4",  group: "Void Scans", date: "Sep 19, 2023", dot: "red" },
    { v: 13,       n: 136, sub: "Crimson Rain — pt 3",  group: "Void Scans", date: "Sep 12, 2023", dot: "red" },
  ],
};

// ── Data-access layer ────────────────────────────────────────────────
// Thin, awaitable helpers so server components can treat this like an
// async data source without refactoring when the real API lands.

export async function getAllManga(): Promise<Manga[]> {
  return MANGA;
}

export async function getMangaById(id: string): Promise<Manga | undefined> {
  return MANGA.find((m) => m.id === id);
}

export async function getChapters(mangaId: string): Promise<Chapter[]> {
  // Fall back to the showcase chapter list so every detail page renders.
  return CHAPTERS[mangaId] ?? CHAPTERS["neon-genesis-requiem"];
}

/** Title used when the home hero block is rendered without parameters. */
export const HERO_MANGA_ID = "abyssal";
/** Title used when MangaDetail receives no `id` (kept for parity with the static kit). */
export const DEFAULT_DETAIL_ID = "neon-genesis-requiem";
