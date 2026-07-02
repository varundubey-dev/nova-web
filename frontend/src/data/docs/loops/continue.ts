import type { DocPage } from "@/types/types";

const continuePage: DocPage = {
  slug: "continue",

  title: "Continue Statement",

  description:
    "The `continue` statement skips the remainder of the current loop iteration and immediately begins the next iteration of the nearest enclosing loop.",

  keywords: [
    "continue",
    "loops",
    "loop control",
    "while",
    "for",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use `continue` to skip the rest of the current iteration without terminating the loop.",
    },

    {
      type: "section",

      id: "skipping-iterations",

      title: "Skipping an Iteration",

      description:
        "When a `continue` statement is encountered, execution immediately proceeds to the next iteration of the nearest enclosing loop. Any remaining statements in the current iteration are skipped.",
    },

    {
      type: "example",

      title: "Using Continue",

      code: `for i in 0...5 {

    if i == 2 {

        continue

    }

    print(i)

}`,

      result: {
        label: "Output",
        content: `0
1
3
4
5`,
      },
    },

    {
      type: "section",

      id: "loop-context",

      title: "Loop Context",

      divider: true,

      description:
        "The `continue` statement is valid only inside loops. Using it outside of a loop results in an error.",
    },

    {
      type: "example",

      title: "Invalid Usage",

      code: `continue`,

      result: {
        label: "Runtime Error",
        content: "Continue statement can only be used inside a loop.",
      },
    },

    {
      type: "note",

      title: "Nearest Enclosing Loop",

      content:
        "When loops are nested, `continue` affects only the innermost loop containing the statement. Outer loops continue executing normally.",
    },

    {
      type: "see-also",

      slugs: [
        "break",
        "while-loops",
        "range-loops",
        "nested-loops",
      ],
    },
  ],
};

export default continuePage;