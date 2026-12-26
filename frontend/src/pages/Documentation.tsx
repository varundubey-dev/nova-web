import { useLayoutEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate, useParams } from "react-router";

import DocsSidebar from "@components/docs/DocsSidebar";
import DocsContent from "@components/docs/DocsContent";
import DocsTOC from "@components/docs/DocsTOC";
import PrevNextNavigation from "@components/docs/PrevNextNavigation";

import { DOC_PAGES } from "@data/docs/pages";

export default function DocumentationPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { slug } = useParams();

  const navigate = useNavigate();

  const currentSlug = slug ?? "introduction";

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [currentSlug]);

  function handleNavigate(slug: string) {
    setSidebarOpen(false);
    navigate(`/docs/${slug}`);
  }

  const page = useMemo(() => DOC_PAGES.get(currentSlug), [currentSlug]);

  if (!page) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-nova-muted">Documentation page not found.</p>
      </div>
    );
  }

  console.log("Current slug:", currentSlug);
console.log("Page title:", page.title);
console.log("Page description:", page.description);

  return (
    <>
    
      <title>{`${page.title} | NOVA Documentation`}</title>

      <meta name="description" content={page.description} />

      <link
        rel="canonical"
        href={`https://nova.varundubey.dev/docs/${page.slug}`}
      />

      <meta
        property="og:title"
        content={`${page.title} | NOVA Documentation`}
      />

      <meta property="og:description" content={page.description} />

      <meta
        property="og:url"
        content={`https://nova.varundubey.dev/docs/${page.slug}`}
      />

      <meta property="og:type" content="article" />
      <div className="min-h-screen bg-nova-bg pt-14">
        <div className="mx-auto flex max-w-[1700px]">
          <div
            className={`fixed inset-y-14 left-0 z-45 transition-transform duration-300 lg:static lg:translate-x-0 ${
              sidebarOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="relative h-full">
              <DocsSidebar
                currentSlug={currentSlug}
                onNavigate={handleNavigate}
              />
            </div>
          </div>

          <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 xl:px-14">
            <DocsContent page={page} />

            <PrevNextNavigation currentSlug={currentSlug} />
          </main>

          <div className="hidden xl:block">
            <DocsTOC page={page} />
          </div>
        </div>

        <button
          onClick={() => setSidebarOpen((open) => !open)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-[#3B82F6] px-4 py-3 text-sm font-medium text-white shadow-lg transition-all hover:bg-[#2563EB] active:scale-95 lg:hidden"
        >
          {sidebarOpen ? <X size={15} /> : <Menu size={15} />}
        </button>

        {sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          />
        )}
      </div>
    </>
  );
}
