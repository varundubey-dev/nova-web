export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  code: string;
}

export interface InteractiveTab {
  id: string;
  label: string;
  docSlug: string;
  code: string;
  description: string;
}

export interface StdLibFunction {
  name: string;
  signature: string;
  description: string;
  example: string;
  returns: string;
}

export interface StdLibModule {
  name: string;
  description: string;
  functions: StdLibFunction[];
}

export interface Example {
  id: string;
  title: string;
  description: string;
  category: string;
  code: string;
  output: string;
}

export interface Release {
  version: string;
  date: string;
  tag: "major" | "minor" | "patch";
  summary: string;
  changes: {
    type: "added" | "changed" | "fixed" | "removed";
    items: string[];
  }[];
}

export interface SidebarCategory {
  id: string;
  title: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  children: SidebarItem[];
}

export interface SidebarItem {
  slug: string;
  external?: boolean;
  href?: string;
  hidden?: boolean;
  badge?: string;
  since?: string;
}

export interface DocPage {
  slug: string;
  title: string;
  description: string;
  keywords?: string[];
  blocks: DocBlock[];
}

export type DocBlock =
  | HeroBlock
  | SectionBlock
  | TableBlock
  | ExampleBlock
  | NoteBlock
  | WarningBlock
  | ListBlock
  | SeeAlsoBlock;

export interface HeroBlock {
  type: "hero";
  summary: string;
}

export interface SectionBlock {
  type: "section";

  id: string;
  title: string;

  description?: string;

  divider?: boolean;
}

export interface TableBlock {
  type: "table";

  title: string;

  columns: string[];
  rows: string[][];

  alignment?: ("left" | "center" | "right")[];
}

export interface ExampleResult {
  label: string;
  content: string;
}

export interface ExampleBlock {
  type: "example";

  title?: string;
  description?: string;

  code: string;

  result?: ExampleResult;
}

export interface ListBlock {
  type: "list";

  title: string;
  items: string[];
}

export interface NoteBlock {
  type: "note";

  title?: string;
  content: string;
}

export interface WarningBlock {
  type: "warning";

  title?: string;
  content: string;
}

export interface SeeAlsoBlock {
  type: "see-also";

  slugs: string[];
}
