import type { DocPage } from "@/types/types";

const helloWorldPage: DocPage = {
  slug: "hello-world",

  title: "Hello, World!",

  description:
    "The traditional first program demonstrates the basic structure of a NOVA program. It introduces the `print()` function and verifies that your installation is working correctly.",

  keywords: [
    "hello world",
    "first program",
    "print",
    "beginner",
    "getting started",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Your first NOVA program consists of a single call to `print()`, which writes text to the console.",
    },

    {
      type: "section",

      id: "first-program",

      title: "Your First Program",

      description:
        "Create a file named `hello.nova` and write the following code.",
    },

    {
      type: "example",

      title: "hello.nova",

      code: `print("Hello, World!")`,
    },

    {
      type: "section",

      id: "running",

      title: "Run the Program",

      divider: true,

      description:
        "Execute the file using the NOVA command-line interface.",
    },

    {
      type: "example",

      code: `nova hello.nova`,

      result: {
        label: "Output",
        content: "Hello, World!",
      },
    },

    {
      type: "section",

      id: "understanding",

      title: "Understanding the Program",

      divider: true,

      description:
        "The `print()` function evaluates its argument and writes the resulting value to the standard output stream. In this example, the argument is a string literal.",
    },

    {
      type: "table",

      title: "Program Breakdown",

      columns: ["Part", "Description"],

      rows: [
        [
          "`print()`",
          "Built-in function used to display values in the console.",
        ],
        [
          "`\"Hello, World!\"`",
          "A string literal passed to the `print()` function.",
        ],
        [
          "`;`",
          "Not required. NOVA statements are separated by newlines.",
        ],
      ],
    },

    {
      type: "note",

      title: "Next Step",

      content:
        "Now that you've successfully run your first program, continue to the Quick Start guide to learn variables, primitive types and basic expressions.",
    },

    {
      type: "see-also",

      slugs: [
        "quick-start",
        "output",
        "variables",
      ],
    },
  ],
};

export default helloWorldPage;