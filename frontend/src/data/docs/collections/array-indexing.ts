import type { DocPage } from "@/types/types";

const arrayIndexingPage: DocPage = {
  slug: "array-indexing",

  title: "Array Indexing",

  description:
    "Array indexing allows individual elements to be accessed using their position within an array. NOVA uses zero-based indexing, meaning the first element is always located at index `0`.",

  keywords: [
    "array indexing",
    "index",
    "arrays",
    "zero based indexing",
    "nested arrays",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Every element in an array has an index. Use square bracket notation (`[]`) to access elements by their position.",
    },

    {
      type: "section",

      id: "zero-based-indexing",

      title: "Zero-Based Indexing",

      description:
        "NOVA arrays begin counting from `0`. The first element is at index `0`, the second at index `1`, and so on.",
    },

    {
      type: "example",

      title: "Accessing Elements",

      code: `numbers: [N] = [
    10,
    20,
    30
]

print(numbers[0])

print(numbers[1])

print(numbers[2])`,

      result: {
        label: "Output",
        content: `10
20
30`,
      },
    },

    {
      type: "section",

      id: "nested-indexing",

      title: "Nested Array Indexing",

      divider: true,

      description:
        "Elements inside nested arrays are accessed by applying indexing repeatedly. Each pair of square brackets selects the next level of the array.",
    },

    {
      type: "example",

      title: "Accessing Nested Elements",

      code: `matrix: [[N]] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print(matrix[0][1])`,

      result: {
        label: "Output",
        content: "2",
      },
    },

    {
      type: "note",

      title: "Index Order",

      content:
        "For nested arrays, the first index selects the outer array, while each additional index selects the next nested level.",
    },

    {
      type: "see-also",

      slugs: [
        "arrays",
        "nested-arrays",
        "array-mutation",
      ],
    },
  ],
};

export default arrayIndexingPage;