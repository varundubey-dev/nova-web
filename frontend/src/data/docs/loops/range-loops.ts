import type { DocPage } from "@/types/types";

const rangeLoopsPage: DocPage = {
  slug: "range-loops",

  title: "Range Loops",

  description:
    "Range loops iterate over a sequence of numbers without requiring manual loop variables or conditions. NOVA supports both exclusive and inclusive ranges, as well as automatic descending ranges.",

  keywords: [
    "range loops",
    "for",
    "ranges",
    "iteration",
    "inclusive",
    "exclusive",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Range loops automatically iterate through a sequence of numbers. They are the preferred way to repeat an operation a fixed number of times.",
    },

    {
      type: "section",

      id: "exclusive-ranges",

      title: "Exclusive Ranges",

      description:
        "An exclusive range (`..`) iterates from the starting value up to, but not including, the ending value.",
    },

    {
      type: "example",

      title: "Exclusive Range",

      code: `for i in 0..5 {

    print(i)

}`,

      result: {
        label: "Output",
        content: `0
1
2
3
4`,
      },
    },

    {
      type: "section",

      id: "inclusive-ranges",

      title: "Inclusive Ranges",

      divider: true,

      description:
        "An inclusive range (`...`) includes both the starting and ending values in the iteration.",
    },

    {
      type: "example",

      title: "Inclusive Range",

      code: `for i in 0...5 {

    print(i)

}`,

      result: {
        label: "Output",
        content: `0
1
2
3
4
5`,
      },
    },

    {
      type: "section",

      id: "descending-ranges",

      title: "Descending Ranges",

      divider: true,

      description:
        "If the starting value is greater than the ending value, NOVA automatically iterates in descending order.",
    },

    {
      type: "example",

      title: "Descending Range",

      code: `for i in 5..0 {

    print(i)

}`,

      result: {
        label: "Output",
        content: `5
4
3
2
1`,
      },
    },

    {
      type: "note",

      title: "Automatic Loop Variables",

      content:
        "The loop variable is automatically declared by the runtime and exists only for the duration of the loop.",
    },

    {
      type: "see-also",

      slugs: [
        "while-loops",
        "array-iteration",
        "loop-variables",
        "break",
        "continue",
      ],
    },
  ],
};

export default rangeLoopsPage;