import { useMemo } from "react";

import type { DocPage, SectionBlock } from "@/types/types";

interface DocsTOCProps {
  page: DocPage;
}

export default function DocsTOC({ page }: DocsTOCProps) {
  const sections = useMemo(
    () =>
      page.blocks.filter(
        (block): block is SectionBlock => block.type === "section",
      ),
    [page],
  );

  if (sections.length === 0) {
    return null;
  }

  return (
    <aside className="sticky top-20 hidden h-fit w-64 shrink-0 xl:block">
      <div className="pl-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-nova-muted-dark">
          On this page
        </p>

        <nav className="space-y-1">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();

                document.getElementById(section.id)?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });

                history.replaceState(null, "", `#${section.id}`);
              }}
              className="block rounded-md border-l-2 border-transparent py-1 pl-3 text-sm text-nova-muted transition-colors hover:border-nova-border hover:text-nova-text"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
