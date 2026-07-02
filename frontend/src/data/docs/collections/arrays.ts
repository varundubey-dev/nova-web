import type { DocPage } from "@/types/types";

const arraysPage: DocPage = {
  slug: "arrays",

  title: "Arrays",

  description:
    "Arrays are ordered collections of values that allow multiple items to be stored in a single variable. They preserve insertion order and provide indexed access to every element.",

  keywords: [
    "arrays",
    "collections",
    "ordered",
    "array",
    "elements",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Arrays are NOVA's primary collection type. They can store primitive values as well as other arrays, making them suitable for everything from simple lists to complex data structures.",
    },

    {
      type: "section",

      id: "overview",

      title: "What is an Array?",

      description:
        "An array stores an ordered sequence of values. Elements are accessed using their position within the collection, beginning at index 0.",
    },

    {
      type: "list",

      title: "Arrays can contain",

      items: [
        "Primitive values",
        "Other arrays",
      ],
    },

    {
      type: "section",

      id: "creating-arrays",

      title: "Creating Arrays",

      divider: true,

      description:
        "Arrays are declared using square brackets (`[]`) around their datatype. The datatype determines which values may be stored inside the collection.",
    },

    {
      type: "example",

      title: "Creating an Array",

      code: `numbers: [N] = [
    1,
    2,
    3
]`,
    },

    {
      type: "section",

      id: "empty-arrays",

      title: "Empty Arrays",

      divider: true,

      description:
        "Arrays may be created without any initial elements. Values can be added later as long as they satisfy the array's datatype.",

    },

    {
      type: "example",

      title: "Empty Arrays",

      code: `numbers: [N] = []

names: [S] = []

items: [U] = []`,
    },

    {
      type: "note",

      title: "Array Datatypes",

      content:
        "Every array declares the datatype of the values it stores. NOVA also supports typed arrays, multi-type arrays, and nested arrays for more advanced collection structures.",
    },

    {
      type: "see-also",

      slugs: [
        "typed-arrays",
        "multi-type-arrays",
        "nested-arrays",
        "array-indexing",
        "array-mutation",
      ],
    },
  ],
};

export default arraysPage;