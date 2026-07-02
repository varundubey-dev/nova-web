import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { ChevronDown, ExternalLink, Search } from "lucide-react";
import { SIDEBAR } from "@data/docs/sidebar";
import {
  getDefaultExpanded,
  getSidebarTitle,
  searchSidebar,
} from "@/utils/docs";

interface DocsSidebarProps {
  currentSlug: string;
  onNavigate: (slug: string) => void;
}

export default function DocsSidebar({
  currentSlug,
  onNavigate,
}: DocsSidebarProps) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string[]>(getDefaultExpanded());
  const navRef = useRef<HTMLElement | null>(null);
  const activeRef = useRef<HTMLButtonElement | null>(null);
  const filteredSidebar = useMemo(() => searchSidebar(search), [search]);

  const visibleCategories = useMemo(
    () => filteredSidebar.map((category) => category.id),
    [filteredSidebar],
  );

  function toggleCategory(id: string) {
    if (search.trim()) {
      return;
    }

    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleNavigate(slug: string) {
    const category = SIDEBAR.find((category) =>
      category.children.some((child) => !child.external && child.slug === slug),
    );

    if (category) {
      setExpanded((prev) =>
        prev.includes(category.id) ? prev : [...prev, category.id],
      );
    }

    onNavigate(slug);
  }
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const category = SIDEBAR.find((category) =>
      category.children.some(
        (child) => !child.external && child.slug === currentSlug,
      ),
    );

    if (!category) return;

    setExpanded((prev) =>
      prev.includes(category.id) ? prev : [...prev, category.id],
    );
  }, [currentSlug]);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    requestAnimationFrame(() => {
      const container = navRef.current;
      const active = activeRef.current;

      if (!container || !active) return;

      const top =
        active.getBoundingClientRect().top -
        container.getBoundingClientRect().top +
        container.scrollTop;

      container.scrollTo({
        top: top - container.clientHeight / 2 + active.clientHeight / 2,
        behavior: "smooth",
      });
    });
  }, [currentSlug]);

  return (
    <aside className="sticky top-14 flex h-[calc(100vh-56px)] w-72 shrink-0 flex-col border-r border-nova-border bg-nova-bg">
      {/* Search */}

      <div className="border-b border-nova-border p-4">
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-nova-muted-dark"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-lg border border-nova-border bg-nova-surface py-2 pl-9 pr-3 text-sm text-nova-text outline-none transition-colors placeholder:text-nova-muted-dark focus:border-nova-blue"
          />
        </div>
      </div>

      {/* Navigation */}

      <nav
        ref={navRef}
        className="flex-1 overflow-y-auto py-4 pr-2 overscroll-contain"
      >
        {filteredSidebar.length === 0 && (
          <div className="px-6 py-10 text-center">
            <p className="text-sm text-nova-muted">No pages found.</p>
          </div>
        )}

        {filteredSidebar.map((category) => {
          const isExpanded = search.trim()
            ? visibleCategories.includes(category.id)
            : expanded.includes(category.id);

          return (
            <div key={category.id} className="mb-2">
              {/* Category */}

              <button
                onClick={() => toggleCategory(category.id)}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-xs font-semibold uppercase tracking-wider text-nova-muted transition-colors hover:text-nova-text"
              >
                {category.title}

                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Children */}

              {isExpanded && (
                <div className="mt-1 space-y-0.5">
                  {category.children.map((item) => {
                    const active = item.slug === currentSlug;

                    if (item.external) {
                      return (
                        <Link
                          key={item.slug}
                          to={item.href!}
                          className="group flex items-center justify-between rounded-r-lg border-l-2 border-transparent px-6 py-2 text-sm text-nova-muted transition-all hover:bg-nova-surface hover:text-nova-text"
                        >
                          <span>{getSidebarTitle(item.slug)}</span>

                          <ExternalLink
                            size={13}
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                          />
                        </Link>
                      );
                    }

                    return (
                      <button
                        key={item.slug}
                        ref={active ? activeRef : null}
                        onClick={() => handleNavigate(item.slug)}
                        className={`group flex w-full items-center rounded-r-lg border-l-2 px-6 py-2 text-left text-sm transition-all ${
                          active
                            ? "border-nova-blue bg-nova-blue/10 font-medium text-nova-blue"
                            : "border-transparent text-nova-muted hover:bg-nova-surface hover:text-nova-text"
                        }`}
                      >
                        <span className="truncate">
                          {getSidebarTitle(item.slug)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
