import type { DocPage } from "@/types/types";

const commentsPage: DocPage = {
  slug: "comments",

  title: "Comments",

  description:
    "Comments allow you to document your code without affecting program execution. They are ignored by the NOVA interpreter and are intended to improve readability and maintainability.",

  keywords: [
    "comments",
    "single-line comments",
    "multi-line comments",
    "documentation",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use comments to explain code, leave notes, or temporarily disable code while developing. Comments are ignored during execution.",
    },

    {
      type: "section",

      id: "single-line-comments",

      title: "Single-Line Comments",

      description:
        "Single-line comments begin with `//` and continue until the end of the current line.",
    },

    {
      type: "example",

      title: "Example",

      code: `// This is a comment`,
    },

    {
      type: "section",

      id: "multi-line-comments",

      title: "Multi-Line Comments",

      divider: true,

      description:
        "Multi-line comments begin with `/*` and end with `*/`. They are useful for longer explanations or temporarily commenting out blocks of code.",
    },

    {
      type: "example",

      title: "Example",

      code: `/*
This is a comment
spanning multiple lines
*/`,
    },

    {
      type: "note",

      title: "Best Practices",

      content:
        "Write comments to explain why code exists rather than what the code does. Well-named variables and functions should make the implementation itself easy to understand.",
    },

    {
      type: "see-also",

      slugs: [
        "variables",
        "output",
        "hello-world",
      ],
    },
  ],
};

export default commentsPage;