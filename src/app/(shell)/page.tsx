import { getAllManga, getMangaById, HERO_MANGA_ID } from "@/lib/mock-data";
import { Hero } from "@/components/manga/Hero";
import { MangaCard } from "@/components/manga/MangaCard";
import { SectionHeader } from "@/components/manga/SectionHeader";
import { MonoTag } from "@/components/ui/MonoTag";

/**
 * Home Dashboard — `/`.
 *
 * Composition (mirrors the Figma `Home Dashboard` frame):
 *   1. Hero block for the featured title.
 *   2. CONTINUE READING rail — in-progress titles, 3 cols.
 *   3. LATEST UPDATES rail — newest chapter releases, 5 cols.
 *   4. RECOMMENDATIONS rail — personalised picks, 5 cols.
 *
 * Server component — all data is fetched at request time via the mock
 * data layer. Swap to real fetches when the API lands.
 */
export default async function HomePage() {
  const all = await getAllManga();
  const hero = (await getMangaById(HERO_MANGA_ID)) ?? all[0];

  const continueReading = all
    .filter((m) => typeof m.progress === "number")
    .slice(0, 3);
  const latestUpdates = all.slice(2, 7);
  const recommendations = all.slice(6, 11);

  return (
    <main className="flex-1 w-full max-w-content mx-auto p-8">
      <Hero manga={hero} />

      {/* ── Continue Reading ───────────────────────────────── */}
      <SectionHeader title="Continue Reading" sub="pick up where you left off" />
      <div className="mt-4 mb-8 grid grid-cols-3 gap-4">
        {continueReading.map((m) => (
          <MangaCard
            key={m.id}
            manga={m}
            href={`/read/${m.id}/${Math.max(1, Math.round((m.chapters || 1) * (m.progress ?? 0)))}`}
            showProgress
            badge={
              <MonoTag variant="brand">
                {Math.round((m.progress ?? 0) * 100)}% Done
              </MonoTag>
            }
          />
        ))}
      </div>

      {/* ── Latest Updates ─────────────────────────────────── */}
      <SectionHeader
        title="Latest Updates"
        sub="see what's hot right now"
        actionLabel="View All"
        actionHref="/explore"
      />
      <div className="mt-4 mb-8 grid grid-cols-5 gap-4">
        {latestUpdates.map((m) => (
          <MangaCard key={m.id} manga={m} showChBadge />
        ))}
      </div>

      {/* ── Recommendations ────────────────────────────────── */}
      <SectionHeader
        title="Recommendations"
        sub="based on your reading preferences"
        actionLabel="View All"
        actionHref="/explore"
      />
      <div className="mt-4 mb-8 grid grid-cols-5 gap-4">
        {recommendations.map((m) => (
          <MangaCard key={m.id} manga={m} />
        ))}
      </div>
    </main>
  );
}
