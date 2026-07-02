import type { SidebarCategory } from "@/types/types";

export const SIDEBAR: SidebarCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    defaultExpanded: true,
    children: [
      { slug: "introduction" },
      { slug: "installation" },
      { slug: "hello-world" },
      { slug: "quick-start" },
    ],
  },

  {
    id: "language-basics",
    title: "Language Basics",
    children: [
      { slug: "comments" },
      { slug: "output" },
      { slug: "primitive-types" },
      { slug: "variables" },
      { slug: "constants" },
      { slug: "expressions" },
    ],
  },

  {
    id: "collections",
    title: "Collections",
    children: [
      { slug: "arrays" },
      { slug: "typed-arrays" },
      { slug: "multi-type-arrays" },
      { slug: "nested-arrays" },
      { slug: "array-indexing" },
      { slug: "array-mutation" },

      { slug: "map-schemas" },
      { slug: "creating-instances" },
      { slug: "optional-properties" },
      { slug: "nested-schemas" },
      { slug: "arrays-of-maps" },
      { slug: "property-access" },
      { slug: "property-mutation" },
    ],
  },

  {
    id: "control-flow",
    title: "Control Flow",
    children: [
      { slug: "conditional-statements" },
      { slug: "ternary-operator" },
      { slug: "block-scope" },
      { slug: "variable-shadowing" },
    ],
  },

  {
    id: "loops",
    title: "Loops",
    children: [
      { slug: "while-loops" },
      { slug: "range-loops" },
      { slug: "array-iteration" },
      { slug: "nested-loops" },
      { slug: "break" },
      { slug: "continue" },
      { slug: "loop-scope" },
      { slug: "loop-variables" },
    ],
  },

  {
    id: "functions",
    title: "Functions",
    children: [
      { slug: "function-declarations" },
      { slug: "function-calls" },
      { slug: "parameters" },
      { slug: "return-values" },
      { slug: "return-type-enforcement" },
      { slug: "early-returns" },
      { slug: "function-scope" },
      { slug: "recursion" },
    ],
  },

  {
    id: "modules",
    title: "Modules",
    children: [
      { slug: "imports" },
      { slug: "selective-imports" },
      { slug: "multiline-imports" },
      { slug: "module-paths" },
      { slug: "aliases" },
      { slug: "exports" },
      { slug: "module-resolution" },
      { slug: "circular-imports" },
    ],
  },

  {
    id: "built-ins",
    title: "Built-in Functions",
    children: [
      {
        slug: "built-in-functions",
        external: true,
        href: "/language/builtins",
      },
    ],
  },

  {
    id: "standard-library",
    title: "Standard Library",
    children: [
      {
        slug: "standard-library",
        external: true,
        href: "/language/stdlib",
      },
    ],
  },

  {
    id: "reference",
    title: "Reference",
    children: [
      { slug: "error-reference" },

      {
        slug: "examples",
        external: true,
        href: "/examples",
      },

      {
        slug: "release-notes",
        external: true,
        href: "/releases",
      },
    ],
  },
];
