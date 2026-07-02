import { DOC_PAGES } from "@data/docs/pages";
import { SIDEBAR } from "@data/docs/sidebar";

import type { SidebarCategory, SidebarItem } from "@/types/types";

export interface FlatSidebarItem extends SidebarItem {
  categoryId: string;
  categoryTitle: string;
}

let flatSidebarCache: FlatSidebarItem[] | null = null;

export function flattenSidebar(): FlatSidebarItem[] {
  if (flatSidebarCache) {
    return flatSidebarCache;
  }

  flatSidebarCache = SIDEBAR.flatMap((category) =>
    category.children.map((item) => ({
      ...item,
      categoryId: category.id,
      categoryTitle: category.title,
    })),
  );

  return flatSidebarCache;
}

export function findSidebarItem(slug: string): FlatSidebarItem | undefined {
  return flattenSidebar().find((item) => item.slug === slug);
}

export function findSidebarCategory(slug: string): SidebarCategory | undefined {
  return SIDEBAR.find((category) =>
    category.children.some((item) => item.slug === slug),
  );
}

export function findPrevNext(slug: string): {
  previous?: FlatSidebarItem;
  next?: FlatSidebarItem;
} {
  const items = flattenSidebar();

  const index = items.findIndex((item) => item.slug === slug);

  return {
    previous: index > 0 ? items[index - 1] : undefined,

    next: index >= 0 && index < items.length - 1 ? items[index + 1] : undefined,
  };
}

export function searchSidebar(query: string): SidebarCategory[] {
  const value = query.trim().toLowerCase();

  if (!value) {
    return SIDEBAR;
  }

  return SIDEBAR.map((category) => ({
    ...category,

    children: category.children.filter((item) => {
      if (item.external) {
        return item.slug.replace(/-/g, " ").toLowerCase().includes(value);
      }

      const page = DOC_PAGES.get(item.slug);

      const searchable = [
        item.slug.replace(/-/g, " "),
        page?.title,
        page?.description,
        ...(page?.keywords ?? []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(value);
    }),
  })).filter((category) => category.children.length > 0);
}

export function getDefaultExpanded(): string[] {
  return SIDEBAR.filter((category) => category.defaultExpanded).map(
    (category) => category.id,
  );
}

export function getSidebarTitle(slug: string): string {
  return (
    DOC_PAGES.get(slug)?.title ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}

export function isExternalPage(slug: string): boolean {
  return !!findSidebarItem(slug)?.external;
}

export function getExternalHref(slug: string): string | undefined {
  return findSidebarItem(slug)?.href;
}

export function getPage(slug: string) {
  return DOC_PAGES.get(slug);
}

export function getAllPages() {
  return [...DOC_PAGES.values()];
}
