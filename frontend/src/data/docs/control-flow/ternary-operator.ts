import type { DocPage } from "@/types/types";

const ternaryOperatorPage: DocPage = {
  slug: "ternary-operator",

  title: "Ternary Operator",

  description:
    "The ternary operator evaluates a condition and returns one of two values. It provides a concise way to express simple conditional logic directly within an expression.",

  keywords: [
    "ternary",
    "conditional expression",
    "?",
    ":",
    "expressions",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Unlike an `if` statement, a ternary operator produces a value. It can be used anywhere an expression is allowed.",
    },

    {
      type: "section",

      id: "syntax",

      title: "Syntax",

      description:
        "A ternary expression consists of a condition, a value returned when the condition is true, and another value returned when the condition is false.",
    },

    {
      type: "example",

      title: "General Syntax",

      code: `condition
    ? value_if_true
    : value_if_false`,
    },

    {
      type: "section",

      id: "assigning-values",

      title: "Assigning Values",

      divider: true,

      description:
        "A ternary expression can be assigned directly to a variable. Only one of the two branches is evaluated and returned.",

    },

    {
      type: "example",

      title: "Choosing Between Two Values",

      code: `status: S = (
    age >= 18
        ? "Adult"
        : "Minor"
)`,
    },

    {
      type: "section",

      id: "using-in-expressions",

      title: "Using Ternary Expressions",

      divider: true,

      description:
        "Because a ternary operator evaluates to a value, it can be used anywhere an expression is accepted, including function arguments and assignments.",

    },

    {
      type: "example",

      title: "Function Argument",

      code: `print(
    isAdmin
        ? "Admin"
        : "User"
)`,
    },

    {
      type: "example",

      title: "Selecting the Larger Value",

      code: `largest: N = (
    x > y
        ? x
        : y
)`,
    },

    {
      type: "section",

      id: "type-compatibility",

      title: "Type Compatibility",

      divider: true,

      description:
        "Both branches of a ternary expression must produce compatible values. The resulting expression must satisfy the datatype expected by its surrounding context.",
    },

    {
      type: "example",

      title: "Incompatible Branch Types",

      code: `value: N = (
    false
        ? 10
        : "Hello"
)`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "note",

      title: "Choosing Between If and Ternary",

      content:
        "Use the ternary operator for simple value selection. When conditional logic spans multiple statements or becomes difficult to read, prefer an `if` statement instead.",
    },

    {
      type: "see-also",

      slugs: [
        "conditional-statements",
        "expressions",
        "block-scope",
      ],
    },
  ],
};

export default ternaryOperatorPage;