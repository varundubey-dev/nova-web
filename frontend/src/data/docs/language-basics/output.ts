import type { DocPage } from "@/types/types";

const outputPage: DocPage = {
  slug: "output",

  title: "Output",

  description:
    "The `print()` function displays values in the console. It can print literals, variables, expressions, or multiple values in a single call, making it the primary way to produce output in NOVA.",

  keywords: [
    "print",
    "output",
    "console",
    "display",
    "stdout",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use `print()` to display values while testing, debugging, or interacting with users. Any valid expression can be passed to the function.",
    },

    {
      type: "section",

      id: "basic-output",

      title: "Basic Output",

      description:
        "The simplest use of `print()` is to display a literal value such as a string or number.",
    },

    {
      type: "example",

      title: "Printing a String",

      code: `print("Hello World")`,

      result: {
        label: "Output",
        content: `Hello World`,
      },
    },

    {
      type: "example",

      title: "Printing a Number",

      code: `print(42)`,

      result: {
        label: "Output",
        content: `42`,
      },
    },

    {
      type: "section",

      id: "printing-variables",

      title: "Printing Variables",

      divider: true,

      description:
        "Variables can be passed directly to `print()`. Their current value is evaluated before being displayed.",
    },

    {
      type: "example",

      title: "Printing a Variable",

      code: `name: S = "Varun"

print(name)`,

      result: {
        label: "Output",
        content: `Varun`,
      },
    },

    {
      type: "section",

      id: "printing-expressions",

      title: "Printing Expressions",

      divider: true,

      description:
        "Expressions are evaluated before their result is printed. This includes arithmetic, comparison, and logical expressions.",
    },

    {
      type: "example",

      title: "Printing an Arithmetic Expression",

      code: `print(5 + 3)`,

      result: {
        label: "Output",
        content: `8`,
      },
    },

    {
      type: "example",

      title: "Printing a Comparison",

      code: `age: N = 19

print(age >= 18)`,

      result: {
        label: "Output",
        content: `true`,
      },
    },

    {
      type: "section",

      id: "multiple-values",

      title: "Printing Multiple Values",

      divider: true,

      description:
        "The `print()` function accepts one or more comma-separated expressions. Each value is automatically separated by a single space in the output.",
    },

    {
      type: "example",

      title: "Multiple Arguments",

      code: `name: S = "Nova"

age: N = 1

print(name, age)`,

      result: {
        label: "Output",
        content: `Nova 1`,
      },
    },

    {
      type: "note",

      title: "Expression Evaluation",

      content:
        "Arguments passed to `print()` are evaluated before they are displayed. This allows complex expressions and function calls to be printed directly.",
    },

    {
      type: "see-also",

      slugs: [
        "variables",
        "expressions",
        "hello-world",
      ],
    },
  ],
};

export default outputPage;