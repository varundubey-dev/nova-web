import type { DocPage } from "@/types/types";

const expressionsPage: DocPage = {
  slug: "expressions",

  title: "Expressions",

  description:
    "Expressions combine values, variables, and operators to produce a new value. NOVA supports arithmetic, comparison, and logical expressions, allowing you to perform calculations and evaluate conditions.",

  keywords: [
    "expressions",
    "operators",
    "arithmetic",
    "comparison",
    "logical",
    "equality",
    "division",
    "modulus",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Expressions are evaluated to produce a single value. They can be used anywhere a value is expected, including variable assignments, conditions, function arguments, and output.",
    },

    {
      type: "section",

      id: "arithmetic-expressions",

      title: "Arithmetic Expressions",

      description:
        "Arithmetic operators perform mathematical calculations using numeric values.",
    },

    {
      type: "table",

      title: "Arithmetic Operators",

      columns: ["Operator", "Purpose"],

      alignment: ["center", "left"],

      rows: [
        ["`+`", "Addition"],
        ["`-`", "Subtraction"],
        ["`*`", "Multiplication"],
        ["`/`", "Division"],
        ["`%`", "Modulus"],
      ],
    },

    {
      type: "example",

      title: "Arithmetic Examples",

      code: `5 + 3

10 - 2

4 * 5

20 / 4

10 % 3`,
    },

    {
      type: "section",

      id: "division",

      title: "Division",

      divider: true,

      description:
        "Division always produces a numeric result. When necessary, NOVA returns a floating-point value instead of truncating the result.",
    },

    {
      type: "example",

      title: "Division Example",

      code: `5 / 2`,

      result: {
        label: "Result",
        content: "2.5",
      },
    },

    {
      type: "section",

      id: "comparison-expressions",

      title: "Comparison Expressions",

      divider: true,

      description:
        "Comparison operators compare two values and always produce a Boolean result (`true` or `false`).",
    },

    {
      type: "table",

      title: "Comparison Operators",

      columns: ["Operator", "Meaning"],

      alignment: ["center", "left"],

      rows: [
        ["`==`", "Equal to"],
        ["`!=`", "Not equal to"],
        ["`<`", "Less than"],
        ["`>`", "Greater than"],
        ["`<=`", "Less than or equal to"],
        ["`>=`", "Greater than or equal to"],
      ],
    },

    {
      type: "example",

      title: "Comparison Example",

      code: `age >= 18`,

      result: {
        label: "Result",
        content: "true",
      },
    },

    {
      type: "section",

      id: "equality",

      title: "Equality",

      divider: true,

      description:
        "Equality compares values based on both their datatype and value. Values of different datatypes are never considered equal.",
    },

    {
      type: "example",

      title: "Equal Values",

      code: `5 == 5`,

      result: {
        label: "Result",
        content: "true",
      },
    },

    {
      type: "example",

      title: "Different Datatypes",

      code: `5 == "5"`,

      result: {
        label: "Result",
        content: "false",
      },
    },

    {
      type: "section",

      id: "logical-expressions",

      title: "Logical Expressions",

      divider: true,

      description:
        "Logical operators combine or invert Boolean expressions, making them useful for building complex conditions.",

    },

    {
      type: "table",

      title: "Logical Operators",

      columns: ["Operator", "Meaning"],

      alignment: ["center", "left"],

      rows: [
        ["`&&`", "Logical AND"],
        ["`||`", "Logical OR"],
        ["`!`", "Logical NOT"],
      ],
    },

    {
      type: "example",

      title: "Logical Expression Examples",

      code: `isAdult && isStudent

loggedIn || isAdmin

!blocked`,
    },

    {
      type: "note",

      title: "Expression Evaluation",

      content:
        "Expressions can be nested and combined to create more complex calculations and conditions. NOVA evaluates every expression before its resulting value is used.",
    },

    {
      type: "see-also",

      slugs: [
        "primitive-types",
        "variables",
        "output",
        "conditional-statements",
      ],
    },
  ],
};

export default expressionsPage;