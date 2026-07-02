import type { DocPage } from "@/types/types";

const nestedArraysPage: DocPage = {
  slug: "nested-arrays",

  title: "Nested Arrays",

  description:
    "Nested arrays allow arrays to contain other arrays as elements. They are useful for representing structured or multi-dimensional data such as matrices, tables, and grids.",

  keywords: [
    "nested arrays",
    "arrays",
    "multidimensional arrays",
    "matrix",
    "collections",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A nested array is simply an array whose elements are themselves arrays. NOVA supports nesting to any depth, provided each level follows its declared datatype.",
    },

    {
      type: "section",

      id: "declaration",

      title: "Declaring Nested Arrays",

      description:
        "Nested arrays are declared by nesting array datatypes inside one another. Each level describes the structure of the values it contains.",
    },

    {
      type: "example",

      title: "Two-Dimensional Number Array",

      code: `matrix: [[N]] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]`,
    },

    {
      type: "section",

      id: "understanding-structure",

      title: "Understanding the Structure",

      divider: true,

      description:
        "In a nested array, every element of the outer array is another array. In the example above, each row is a `[N]`, while the complete matrix is a `[[N]]`.",
    },

    {
      type: "note",

      title: "Common Use Cases",

      content:
        "Nested arrays are commonly used to represent tables, matrices, game boards, grids, and other data organized into rows and columns.",
    },

    {
      type: "see-also",

      slugs: ["arrays", "typed-arrays", "multi-type-arrays", "array-indexing"],
    },
  ],
};

export default nestedArraysPage;
