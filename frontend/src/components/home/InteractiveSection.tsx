import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { METADATA } from "@data/metadata";
import { Play, BookOpen } from "lucide-react";
import { interactiveTabs } from "@data/interactiveTab";
import NovaCode from "@components/NovaCode";
import CopyButton from "@components/CopyButton";

export default function InteractiveSection() {
  const [activeTab, setActiveTab] = useState("variables");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  const currentTab =
    interactiveTabs.find((t) => t.id === activeTab) || interactiveTabs[0];

  useEffect(() => {
    if (window.innerWidth >= 1024) return;

    const container = tabsContainerRef.current;
    const button = tabRefs.current[activeTab];

    if (!container || !button) return;

    container.scrollTo({
      left:
        button.offsetLeft - container.clientWidth / 2 + button.clientWidth / 2,
      behavior: "smooth",
    });
  }, [activeTab]);

  return (
    <section className="border-y border-nova-border bg-nova-surface/30 py-24">
      <div className="mx-auto max-w-300 px-6">
        <div className="mb-12 text-center">
          <h2 className="nova-section-title mb-4">Explore the language</h2>

          <p className="nova-section-subtitle mx-auto text-center">
            See how {METADATA.name} handles different programming concepts with
            clean, readable syntax.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <div>
            <div
              ref={tabsContainerRef}
              className="-mx-6 mb-6 overflow-x-auto px-6 scrollbar-none lg:mx-0 lg:overflow-visible lg:px-0"
            >
              <div className="flex w-max gap-1.5 lg:w-auto lg:flex-wrap">
                {interactiveTabs.map((tab) => (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`shrink-0 whitespace-nowrap rounded px-3 py-1.5 text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-nova-blue text-white"
                        : "border border-nova-border bg-nova-surface text-nova-muted hover:border-nova-blue/40 hover:text-nova-text"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="nova-surface p-4">
              <div className="mb-3 flex items-center justify-between border-b border-nova-border pb-3">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-nova-red opacity-60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-nova-yellow opacity-60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-nova-green opacity-60" />

                  <span className="ml-1 font-mono text-xs text-nova-muted-dark">
                    example.nova
                  </span>
                </div>

                <CopyButton text={currentTab.code} size="sm" />
              </div>

              <NovaCode code={currentTab.code} />
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <div className="nova-surface p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-6 w-1 rounded-full bg-nova-blue" />

                <h3 className="font-semibold text-nova-text">
                  {currentTab.label}
                </h3>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-nova-muted">
                {currentTab.description}
              </p>

              <div className="space-y-3">
                <Link
                  to={`/playground?code=${encodeURIComponent(currentTab.code)}`}
                  className="nova-btn-primary w-full justify-center py-2.5 text-sm"
                >
                  <Play size={14} />
                  Run in Playground
                </Link>

                <Link
                  to={
                    currentTab.docSlug === "standard-library"
                      ? "/language/stdlib"
                      : `/docs/${currentTab.docSlug}`
                  }
                  className="nova-btn-secondary w-full justify-center py-2.5 text-sm"
                >
                  <BookOpen size={14} />
                  Read Documentation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
