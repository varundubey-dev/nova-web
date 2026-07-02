import type { DocPage } from "@/types/types";

const primitiveTypesPage: DocPage = {
  slug: "primitive-types",

  title: "Primitive Types",

  description:
    "Primitive types are the fundamental building blocks of every NOVA program. Every value belongs to a datatype, allowing NOVA to perform static type checking and detect invalid operations before execution.",

  keywords: [
    "primitive",
    "types",
    "number",
    "string",
    "boolean",
    "any",
    "null",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "NOVA provides four primitive datatypes: Number, String, Boolean and Any. Together they represent the basic values used throughout the language.",
    },

    {
      type: "table",

      title: "Available Primitive Types",

      columns: ["Type", "Name", "Description"],

      alignment: ["center", "left", "left"],

      rows: [
        [
          "`N`",
          "Number",
          "Stores integer and floating-point numeric values.",
        ],

        [
          "`S`",
          "String",
          "Stores sequences of characters enclosed in double quotes.",
        ],

        [
          "`B`",
          "Boolean",
          "Stores either `true` or `false`.",
        ],

        [
          "`U`",
          "Any",
          "Can store values of any supported datatype.",
        ],
      ],
    },

    {
      type: "example",

      title: "Declaring Primitive Values",

      description:
        "Each variable is declared using a datatype followed by an initial value.",

      code: `name: S = "Varun"

age: N = 19

isAdult: B = true

value: U = "Hello"`,
    },

    {
      type: "section",

      id: "any-type",

      title: "The Any Type",

      divider: true,

      description:
        "The Any type (`U`) accepts values of any datatype. Unlike the other primitive types, it is not restricted to a single kind of value.",
    },

    {
      type: "example",

      title: "Using the Any Type",

      code: `value: U = "Hello"

value = 100

value = false

value = null`,
    },

    {
      type: "section",

      id: "null-values",

      title: "Null Values",

      divider: true,

      description:
        "`null` represents the absence of a value. Any primitive type may hold `null` until a value is assigned.",
    },

    {
      type: "example",

      title: "Assigning Null",

      code: `name: S = null

age: N = null

value: U = null`,
    },

    {
      type: "example",

      title: "Comparing with Null",

      description:
        "Null values may only be compared for equality.",

      code: `value == null`,
    },

    {
      type: "warning",

      title: "Invalid Operation",

      content:
        "Arithmetic and other non-equality operations cannot be performed on null values.",
    },

    {
      type: "example",

      title: "Invalid Null Arithmetic",

      code: `null + 5`,

      result: {
        label: "Runtime Error",
        content: "Cannot perform arithmetic on null.",
      },
    },

    {
      type: "note",

      title: "Static Type Safety",

      content:
        "Primitive types allow NOVA to validate assignments, function arguments, and expressions, helping detect datatype mismatches before program execution.",
    },

    {
      type: "see-also",

      slugs: [
        "variables",
        "constants",
        "expressions",
      ],
    },
  ],
};

export default primitiveTypesPage;