/**
 * NOAH MMS — domain types.
 * These mirror the mock data shape; when a real API is wired in,
 * the same types should hold (or be the source of generated types).
 */

export type MangaStatus = "ongoing" | "completed" | "hiatus" | "cancelled";

export interface Manga {
  id: string;
  title: string;
  author: string;
  illustrator: string;
  genres: string[];
  status: MangaStatus;
  rating: number;
  chapters: number;
  lastUpdate?: string;
  /** HSL hue (0-360) — feeds the procedural cover generator. */
  coverHue: number;
  /** Secondary HSL hue for the procedural cover. */
  coverHue2: number;
  synopsis?: string;
  /** 0..1 fractional reading progress. Absent = not started. */
  progress?: number;
  /** Marks a title as currently trending. Renders the HOT badge. */
  hot?: boolean;
  format?: "Manga" | "Manhwa" | "Manhua";
  statusLabel?: string;
}

export interface Chapter {
  /** Volume key — number, or "latest" for unbinned recent releases. */
  v: number | "latest";
  /** Chapter number (1-indexed). */
  n: number;
  /** Chapter subtitle. */
  sub: string;
  /** Translation group attribution. */
  group: string;
  date: string;
  /** Render colour for the group dot. "red" = active Translation Group. */
  dot: "red" | "gray";
}
