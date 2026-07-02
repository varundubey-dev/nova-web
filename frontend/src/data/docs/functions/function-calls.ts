import type { DocPage } from "@/types/types";

const functionCallsPage: DocPage = {
  slug: "function-calls",

  title: "Function Calls",

  description:
    "Function calls execute previously declared functions. A function is invoked using its name followed by parentheses, and any arguments are evaluated before being passed to the function.",

  keywords: [
    "function calls",
    "calling functions",
    "invocation",
    "arguments",
    "expressions",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Calling a function executes its body. Function calls may be used as standalone statements or anywhere an expression is allowed.",
    },

    {
      type: "section",

      id: "calling-functions",

      title: "Calling Functions",

      description:
        "Invoke a function by writing its name followed by parentheses. Parentheses are required even when the function accepts no arguments.",
    },

    {
      type: "example",

      title: "Basic Function Call",

      code: `greet()`,
    },

    {
      type: "section",

      id: "argument-evaluation",

      title: "Argument Evaluation",

      divider: true,

      description:
        "Arguments are evaluated before the function begins execution. The resulting values are then passed to the corresponding parameters.",
    },

    {
      type: "section",

      id: "function-expressions",

      title: "Using Function Calls in Expressions",

      divider: true,

      description:
        "Because a function call produces a value, it can be used anywhere an expression is allowed.",

    },

    {
      type: "example",

      title: "Using a Function Call in an Expression",

      code: `result: N = (
    double(10) +
    double(5)
)`,
    },

    {
      type: "section",

      id: "nested-function-calls",

      title: "Nested Function Calls",

      divider: true,

      description:
        "Function calls may be nested. The return value of one function call can be used directly as an argument to another.",

    },

    {
      type: "example",

      title: "Nested Function Calls",

      code: `print(
    add(
        add(1, 2),
        add(3, 4)
    )
)`,
    },

    {
      type: "note",

      title: "Calling Functions Multiple Times",

      content:
        "A function declaration defines reusable behavior. The same function may be called repeatedly with different arguments throughout a program.",
    },

    {
      type: "see-also",

      slugs: [
        "function-declarations",
        "parameters",
        "return-values",
        "expressions",
      ],
    },
  ],
};

export default functionCallsPage;