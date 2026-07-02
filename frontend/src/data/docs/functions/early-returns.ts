import type { DocPage } from "@/types/types";

const earlyReturnsPage: DocPage = {
  slug: "early-returns",

  title: "Early Returns",

  description:
    "The `return` statement immediately terminates function execution. Any statements that appear after a `return` are not executed.",

  keywords: [
    "early return",
    "return",
    "functions",
    "control flow",
    "execution",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A `return` statement ends the current function immediately, regardless of where it appears within the function body.",
    },

    {
      type: "section",

      id: "terminating-execution",

      title: "Terminating Function Execution",

      description:
        "When a `return` statement is executed, control immediately returns to the caller. Any remaining statements inside the function are skipped.",
    },

    {
      type: "example",

      title: "Early Return",

      code: `fn test() {

    print("Start")

    return

    print("Never Runs")

}`,
    },

    {
      type: "section",

      id: "unreachable-code",

      title: "Unreachable Code",

      divider: true,

      description:
        "Statements written after an unconditional `return` are unreachable because function execution has already ended.",
    },

    {
      type: "note",

      title: "Simplifying Control Flow",

      content:
        "Early returns are commonly used to exit a function as soon as a condition is met, reducing unnecessary nesting and making functions easier to read.",
    },

    {
      type: "see-also",

      slugs: [
        "return-values",
        "return-type-enforcement",
        "conditional-statements",
        "function-calls",
      ],
    },
  ],
};

export default earlyReturnsPage;