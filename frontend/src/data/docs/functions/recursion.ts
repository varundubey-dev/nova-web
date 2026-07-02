import type { DocPage } from "@/types/types";

const recursionPage: DocPage = {
  slug: "recursion",

  title: "Recursion",

  description:
    "Recursion allows a function to invoke itself in order to solve a problem by breaking it into smaller, similar subproblems. Each recursive call creates a new function execution until a terminating condition is reached.",

  keywords: [
    "recursion",
    "recursive functions",
    "functions",
    "factorial",
    "call stack",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A recursive function solves a problem by calling itself with a smaller input until a terminating condition stops further recursion.",
    },

    {
      type: "section",

      id: "recursive-functions",

      title: "Recursive Functions",

      description:
        "A function may invoke itself directly. Each recursive call executes independently with its own parameters and local variables.",
    },

    {
      type: "example",

      title: "Recursive Factorial",

      code: `fn factorial(n: N) -> N {

    if n <= 1 {

        return 1

    }

    return n * factorial(
        n - 1
    )

}`,
    },

    {
      type: "section",

      id: "terminating-condition",

      title: "Terminating Condition",

      divider: true,

      description:
        "Every recursive function should include a terminating condition, often called the base case. Without one, the function continues calling itself indefinitely.",
    },

    {
      type: "note",

      title: "Independent Function Calls",

      content:
        "Each recursive call creates a new function scope with its own parameters and local variables. Previous calls remain suspended until the current call returns.",
    },

    {
      type: "warning",

      title: "Infinite Recursion",

      content:
        "A recursive function that never reaches its terminating condition will continue calling itself indefinitely, eventually exhausting the available call stack.",
    },

    {
      type: "see-also",

      slugs: [
        "function-calls",
        "function-scope",
        "return-values",
        "conditional-statements",
      ],
    },
  ],
};

export default recursionPage;