import type { DocPage } from "@/types/types";

const arrayMutationPage: DocPage = {
  slug: "array-mutation",

  title: "Array Mutation",

  description:
    "Array mutation allows existing elements to be modified after an array has been created. Values can be updated by assigning a new value to an element at a specific index.",

  keywords: [
    "array mutation",
    "arrays",
    "assignment",
    "index assignment",
    "immutable arrays",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Mutable arrays can be modified by assigning a new value to an existing index. Every assigned value must satisfy the array's declared datatype.",
    },

    {
      type: "section",

      id: "updating-elements",

      title: "Updating Elements",

      description:
        "Assign a new value to an element using its index. The value replaces the existing element while preserving the rest of the array.",
    },

    {
      type: "example",

      title: "Updating an Array Element",

      code: `numbers: [N] = [
    1,
    2,
    3
]

numbers[0] = 10`,

      result: {
        label: "Result",
        content: `[10, 2, 3]`,
      },
    },

    {
      type: "section",

      id: "type-validation",

      title: "Type Validation",

      divider: true,

      description:
        "The new value must match the datatype declared for the array. Assigning an incompatible datatype produces a runtime error.",
    },

    {
      type: "example",

      title: "Invalid Assignment",

      code: `numbers: [N] = [
    1,
    2,
    3
]

numbers[0] = "hello"`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "section",

      id: "immutable-arrays",

      title: "Immutable Arrays",

      divider: true,

      description:
        "Arrays declared as constants are immutable. Once created, none of their elements can be modified.",
    },

    {
      type: "example",

      title: "Attempting to Modify an Immutable Array",

      code: `numbers:: [N] = [
    1,
    2,
    3
]

numbers[0] = 10`,

      result: {
        label: "Runtime Error",
        content: "Cannot modify immutable collection.",
      },
    },

    {
      type: "note",

      title: "Mutability",

      content:
        "Only arrays declared as variables can be modified. Arrays declared as constants remain immutable for their entire lifetime.",
    },

    {
      type: "see-also",

      slugs: [
        "arrays",
        "array-indexing",
        "typed-arrays",
        "constants",
      ],
    },
  ],
};

export default arrayMutationPage;