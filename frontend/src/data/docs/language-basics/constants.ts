import type { DocPage } from "@/types/types";

const constantsPage: DocPage = {
  slug: "constants",

  title: "Constants",

  description:
    "Constants store values that cannot be modified after they have been initialized. They are ideal for values that should remain unchanged throughout program execution, such as configuration values and mathematical constants.",

  keywords: [
    "constants",
    "immutable",
    "assignment",
    "initialization",
    "readonly",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Constants are declared using the `::` operator. Once initialized, their value becomes immutable and cannot be reassigned.",
    },

    {
      type: "section",

      id: "declaration",

      title: "Constant Declaration",

      description:
        "Constants are declared using the `::` operator followed by a datatype and an optional initial value.",
    },

    {
      type: "example",

      title: "Declaration With Assignment",

      description:
        "The most common way to declare a constant is to initialize it immediately.",

      code: `PI:: N = 3.14159`,
    },

    {
      type: "example",

      title: "Declaration Without Assignment",

      description:
        "Constants may also be declared first and initialized later. However, they can only be assigned a value once.",

      code: `VERSION:: S

VERSION = "1.0"`,
    },

    {
      type: "section",

      id: "immutability",

      title: "Immutability",

      divider: true,

      description:
        "Once a constant has been initialized, its value is permanently fixed. Any attempt to modify it results in a runtime error.",
    },

    {
      type: "example",

      title: "Attempting to Reassign a Constant",

      code: `VERSION:: S = "1.0"

VERSION = "2.0"`,

      result: {
        label: "Runtime Error",
        content: "Cannot reassign immutable variable.",
      },
    },

    {
      type: "note",

      title: "When to Use Constants",

      content:
        "Use constants for values that should never change, such as mathematical constants, configuration values, version numbers, or application settings.",
    },

    {
      type: "see-also",

      slugs: [
        "variables",
        "primitive-types",
        "expressions",
      ],
    },
  ],
};

export default constantsPage;