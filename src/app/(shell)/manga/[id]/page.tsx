import { notFound } from "next/navigation";
import { getMangaById, getChapters, DEFAULT_DETAIL_ID } from "@/lib/mock-data";
import { DetailHero } from "@/components/manga/DetailHero";
import { ChapterList } from "@/components/manga/ChapterList";

/**
 * Manga Detail — `/manga/[id]`.
 *
 * Mirrors the Figma `Manga Detail` frame:
 *   - Cover + metadata header (DetailHero)
 *   - Left column: Synopsis + Archive Data panels
 *   - Right column: grouped Chapter list
 *
 * Server component — the only client-side state on the page lives inside
 * DetailHero (library/favourite toggles).
 */
export default async function MangaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const manga = (await getMangaById(id)) ?? (await getMangaById(DEFAULT_DETAIL_ID));
  if (!manga) notFound();

  const chapters = await getChapters(manga.id);

  return (
    <main className="flex-1 w-full max-w-content mx-auto p-8">
      <DetailHero manga={manga} />

      {/* Body ───────────────────────────────────────────────── */}
      <div className="grid grid-cols-[320px_1fr] gap-8 pb-16">
        {/* Left column: panels */}
        <div>
          <Panel title="Synopsis">
            <p className="m-0 font-sans text-[14px] leading-[1.6] text-content-secondary">
              {manga.synopsis ??
                "Synopsis pending. Archive entry has not been populated by the curator."}
            </p>
          </Panel>
          <Panel title="Archive Data" className="mt-4">
            <DataRow k="Status" v={manga.statusLabel ?? (manga.status === "completed" ? "Completed" : "Publishing")} />
            <DataRow k="Format" v={manga.format ?? "Manga"} />
            <DataRow k="Chapters" v={manga.chapters} />
            <DataRow k="Last Update" v={manga.lastUpdate ?? "—"} />
            <DataRow k="Rating" v={`★ ${manga.rating}`} />
          </Panel>
        </div>

        {/* Right column: chapter list */}
        <ChapterList mangaId={manga.id} chapters={chapters} />
      </div>
    </main>
  );
}

// ── Page-local primitives ─────────────────────────────────────────────

function Panel({
  title, children, className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={
        "bg-surface border border-stroke-subtle rounded-lg p-[20px_22px] " +
        (className ?? "")
      }
    >
      <h3 className="font-display font-bold text-[20px] uppercase m-0 mb-3 text-content-primary">
        {title}
      </h3>
      {children}
    </section>
  );
}

function DataRow({ k, v }: { k: string; v: string | number }) {
  return (
    <div
      className={
        "flex justify-between items-center py-2 " +
        "border-b border-stroke-subtle last:border-b-0 " +
        "font-mono text-[12px]"
      }
    >
      <span className="text-content-secondary">{k}</span>
      <span className="text-content-primary">{v}</span>
    </div>
  );
}
