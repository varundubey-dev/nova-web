import type { DocPage } from "@/types/types";

const breakPage: DocPage = {
  slug: "break",

  title: "Break Statement",

  description:
    "The `break` statement immediately terminates the nearest enclosing loop. Program execution then continues with the first statement following the loop.",

  keywords: [
    "break",
    "loops",
    "loop control",
    "while",
    "for",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use `break` to exit a loop before it naturally finishes iterating.",
    },

    {
      type: "section",

      id: "breaking-out-of-loops",

      title: "Exiting a Loop",

      description:
        "When a `break` statement is encountered, execution immediately leaves the nearest enclosing loop. Any remaining iterations are skipped.",
    },

    {
      type: "example",

      title: "Using Break",

      code: `for i in 0...10 {

    if i == 5 {

        break

    }

}`,
    },

    {
      type: "section",

      id: "loop-context",

      title: "Loop Context",

      divider: true,

      description:
        "The `break` statement is valid only inside loops. Using it outside of a loop results in an error.",
    },

    {
      type: "example",

      title: "Invalid Usage",

      code: `break`,

      result: {
        label: "Runtime Error",
        content: "Break statement can only be used inside a loop.",
      },
    },

    {
      type: "note",

      title: "Nearest Enclosing Loop",

      content:
        "When loops are nested, `break` exits only the innermost loop containing the statement. Outer loops continue executing normally.",
    },

    {
      type: "see-also",

      slugs: [
        "continue",
        "while-loops",
        "range-loops",
        "nested-loops",
      ],
    },
  ],
};

export default breakPage;