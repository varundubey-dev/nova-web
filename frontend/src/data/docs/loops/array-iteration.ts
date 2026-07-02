import type { DocPage } from "@/types/types";

const arrayIterationPage: DocPage = {
  slug: "array-iteration",

  title: "Array Iteration",

  description:
    "Array iteration allows every element of an array to be processed sequentially without manually managing indexes. NOVA automatically assigns each element to a loop variable during iteration.",

  keywords: [
    "array iteration",
    "for",
    "arrays",
    "iteration",
    "loop",
    "foreach",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Iterating directly over an array is the simplest way to process every element in order. Each iteration provides the next element of the collection.",
    },

    {
      type: "section",

      id: "iterating-arrays",

      title: "Iterating Over Arrays",

      description:
        "Use a `for` loop with the `in` keyword to traverse every element of an array. The loop variable is automatically assigned the current element on each iteration.",
    },

    {
      type: "example",

      title: "Array Iteration",

      code: `names: [S] = [
    "Varun",
    "Alex",
    "John"
]

for name in names {

    print(name)

}`,

      result: {
        label: "Output",
        content: `Varun
Alex
John`,
      },
    },

    {
      type: "section",

      id: "iterable-types",

      title: "Iterable Types",

      divider: true,

      description:
        "A `for` loop can iterate over any iterable value supported by NOVA.",
    },

    {
      type: "list",

      title: "Supported Iterables",

      items: [
        "Arrays",
        "Nested Arrays",
        "Ranges",
      ],
    },

    {
      type: "note",

      title: "Iteration Order",

      content:
        "Elements are visited in the same order they appear in the array, beginning with the first element and ending with the last.",
    },

    {
      type: "see-also",

      slugs: [
        "arrays",
        "range-loops",
        "loop-variables",
        "nested-loops",
      ],
    },
  ],
};

export default arrayIterationPage;