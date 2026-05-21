import { notFound } from "next/navigation";
import { getMangaById } from "@/lib/mock-data";
import { ReaderShell } from "@/components/reader/ReaderShell";

/**
 * Reader View — `/read/[id]/[chapter]`.
 *
 * Lives outside the `(shell)` route group so the sidebar/topbar/footer
 * never render — the reader is full-bleed black, per the spec.
 *
 * Server component shell: resolves the manga + chapter, then hands off
 * to the client-side ReaderShell which owns all in-view state (page,
 * mode, fit, etc).
 */
export default async function ReaderPage({
  params,
}: {
  params: Promise<{ id: string; chapter: string }>;
}) {
  const { id, chapter } = await params;
  const manga = await getMangaById(id);
  if (!manga) notFound();

  // Chapter param is a URL fragment — coerce + floor to safe range.
  const chapterNum = Math.max(1, Math.min(manga.chapters, parseInt(chapter, 10) || 1));

  return <ReaderShell manga={manga} chapter={chapterNum} />;
}
