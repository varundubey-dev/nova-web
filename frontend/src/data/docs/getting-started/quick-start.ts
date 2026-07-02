import type { DocPage } from "@/types/types";

const quickStartPage: DocPage = {
  slug: "quick-start",

  title: "Quick Start",

  description:
    "This guide introduces the core syntax of NOVA through a small program. You'll learn variable declarations, primitive types, expressions and output before exploring each feature in detail.",

  keywords: [
    "quick start",
    "beginner",
    "first program",
    "variables",
    "expressions",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "In just a few minutes you'll write a complete NOVA program using variables, expressions and the built-in `print()` function.",
    },

    {
      type: "section",

      id: "complete-example",

      title: "A Complete Example",

      description:
        "The following program demonstrates several core language features working together.",
    },

    {
      type: "example",

      title: "main.nova",

      code: `name: S = "Nova"

version: N = 1.0

isStable: B = true

print("Language:", name)

print("Version:", version)

print("Stable:", isStable)`,

      result: {
        label: "Output",
        content: `Language: Nova
Version: 1
Stable: true`,
      },
    },

    {
      type: "section",

      id: "what-you-used",

      title: "What You Just Used",

      divider: true,

      description:
        "This small program introduces several fundamental language features that are explained throughout the documentation.",
    },

    {
      type: "table",

      title: "Language Features",

      columns: ["Feature", "Purpose"],

      rows: [
        [
          "Variables",
          "Store values that can be referenced later.",
        ],
        [
          "Primitive Types",
          "Specify the datatype of every variable.",
        ],
        [
          "String Literals",
          "Represent text enclosed in double quotes.",
        ],
        [
          "Number Literals",
          "Represent integer and floating-point values.",
        ],
        [
          "Boolean Values",
          "Represent either `true` or `false`.",
        ],
        [
          "`print()`",
          "Displays values in the console.",
        ],
      ],
    },

    {
      type: "section",

      id: "next-steps",

      title: "Continue Learning",

      divider: true,

      description:
        "You're now familiar with the basic structure of a NOVA program. Continue through the documentation to learn each language feature in depth.",
    },

    {
      type: "see-also",

      slugs: [
        "primitive-types",
        "variables",
        "constants",
        "expressions",
        "output",
      ],
    },
  ],
};

export default quickStartPage;