import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { Footer } from "@/components/layout/Footer";

/**
 * ShellLayout — chrome wrapper for the standard app surfaces.
 *
 * Applied to everything in the `(shell)` route group: home dashboard,
 * manga detail, library, explore, etc. The reader route (/read/...)
 * lives outside this group and is full-bleed.
 */
export default function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col bg-surface-base">
        <Topbar />
        {children}
        <Footer />
      </div>
    </div>
  );
}
