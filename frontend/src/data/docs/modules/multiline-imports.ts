import type { DocPage } from "@/types/types";

const multilineImportsPage: DocPage = {
  slug: "multiline-imports",

  title: "Multiline Imports",

  description:
    "Multiline imports improve readability when importing many declarations from a module. Parentheses allow the import list to span multiple lines while remaining a single import statement.",

  keywords: [
    "multiline imports",
    "imports",
    "modules",
    "parentheses",
    "formatting",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use multiline imports to organize long import lists into a clean, readable format.",
    },

    {
      type: "section",

      id: "using-parentheses",

      title: "Using Parentheses",

      description:
        "Enclose the import list in parentheses to split declarations across multiple lines. The entire declaration is still treated as a single import statement.",
    },

    {
      type: "example",

      title: "Multiline Import",

      code: `import (
    greet,
    add,
    multiply
) from math`,
    },

    {
      type: "section",

      id: "aliases",

      title: "Aliases in Multiline Imports",

      divider: true,

      description:
        "Individual imported declarations may define aliases while using the multiline import syntax.",
    },

    {
      type: "example",

      title: "Multiline Import with Aliases",

      code: `import (
    greet as hello,
    add,
    multiply as mul
) from math`,
    },

    {
      type: "note",

      title: "Readability",

      content:
        "Multiline imports are functionally identical to single-line selective imports. They exist purely to improve readability when importing many declarations.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "selective-imports",
        "aliases",
      ],
    },
  ],
};

export default multilineImportsPage;