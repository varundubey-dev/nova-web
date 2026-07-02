import { Link } from "react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { findPrevNext, getSidebarTitle } from "@/utils/docs";

interface PrevNextNavigationProps {
  currentSlug: string;
}

export default function PrevNextNavigation({
  currentSlug,
}: PrevNextNavigationProps) {
  const { previous, next } = findPrevNext(currentSlug);

  if (!previous && !next) {
    return null;
  }

  return (
    <nav className="mt-16 flex items-center justify-between border-t border-nova-border pt-8">
      {previous ? (
        <Link
          to={`/docs/${previous.slug}`}
          className="group inline-flex items-center gap-2 text-sm text-nova-muted transition-colors hover:text-nova-blue"
        >
          <ChevronLeft
            size={16}
            className="transition-transform group-hover:-translate-x-0.5"
          />

          <span>{getSidebarTitle(previous.slug)}</span>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          to={`/docs/${next.slug}`}
          className="group inline-flex items-center gap-2 text-sm text-nova-muted transition-colors hover:text-nova-blue"
        >
          <span>{getSidebarTitle(next.slug)}</span>

          <ChevronRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
