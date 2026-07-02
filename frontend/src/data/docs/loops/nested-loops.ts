import type { DocPage } from "@/types/types";

const nestedLoopsPage: DocPage = {
  slug: "nested-loops",

  title: "Nested Loops",

  description:
    "Nested loops allow one loop to execute inside another. They are useful for processing multi-dimensional data, generating combinations, and performing repeated operations across rows and columns.",

  keywords: [
    "nested loops",
    "loops",
    "for",
    "while",
    "iteration",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A loop may contain another loop within its body. The inner loop executes completely for every iteration of the outer loop.",
    },

    {
      type: "section",

      id: "nesting-loops",

      title: "Nesting Loops",

      description:
        "Any loop may be placed inside another loop. During each iteration of the outer loop, the inner loop runs from beginning to end.",
    },

    {
      type: "example",

      title: "Nested Range Loops",

      code: `for i in 0..3 {

    for j in 0..3 {

        print(i, j)

    }

}`,
    },

    {
      type: "section",

      id: "execution-order",

      title: "Execution Order",

      divider: true,

      description:
        "The outer loop advances one iteration at a time. For each outer iteration, the inner loop completes all of its iterations before the outer loop continues.",
    },

    {
      type: "note",

      title: "Common Uses",

      content:
        "Nested loops are commonly used to process matrices, traverse nested arrays, generate coordinate pairs, and compare every element of one collection with another.",
    },

    {
      type: "warning",

      title: "Performance",

      content:
        "Because the inner loop executes for every iteration of the outer loop, deeply nested loops can significantly increase execution time. Use nesting only when necessary.",
    },

    {
      type: "see-also",

      slugs: [
        "while-loops",
        "range-loops",
        "array-iteration",
        "nested-arrays",
      ],
    },
  ],
};

export default nestedLoopsPage;