import type { DocPage } from "@/types/types";

const introductionPage: DocPage = {
  slug: "introduction",

  title: "Introduction",

  description:
    "NOVA is a statically typed programming language designed to be simple to learn while providing a consistent and expressive syntax. This guide introduces the language and serves as the starting point for the complete documentation.",

  keywords: [
    "introduction",
    "overview",
    "getting started",
    "language",
    "nova",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "NOVA is designed around readability, predictable behavior and strong type safety, making it an approachable language for beginners while remaining expressive enough for larger programs.",
    },

    {
      type: "section",

      id: "what-is-nova",

      title: "What is NOVA?",

      description:
        "NOVA is a statically typed interpreted programming language that emphasizes clear syntax, explicit types and consistent language rules. Every feature is designed to be straightforward to read and easy to reason about.",
    },

    {
      type: "list",

      title: "Core Features",

      items: [
        "Static type system",
        "Simple and consistent syntax",
        "Built-in collection types",
        "Schema-based structured data",
        "User-defined functions",
        "Module system",
        "Built-in standard library",
      ],
    },

    {
      type: "section",

      id: "why-nova",

      title: "Why NOVA?",

      divider: true,

      description:
        "NOVA focuses on making programs easy to read without sacrificing type safety. Rather than relying on complex syntax, the language uses explicit declarations and predictable behavior throughout.",
    },

    {
      type: "note",

      title: "Designed for Learning",

      content:
        "The language specification introduces features gradually, allowing new concepts to build upon previously learned ones. This documentation follows the same learning-oriented structure instead of organizing features by language version.",
    },

    {
      type: "section",

      id: "documentation-guide",

      title: "Using This Documentation",

      divider: true,

      description:
        "If you're new to NOVA, start with the Getting Started section and continue through the Language Basics before exploring collections, control flow, functions and modules. API references for built-in functions and the Standard Library are provided separately.",
    },

    {
      type: "see-also",

      slugs: [
        "installation",
        "hello-world",
        "quick-start",
      ],
    },
  ],
};

export default introductionPage;