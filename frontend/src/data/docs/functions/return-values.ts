import type { DocPage } from "@/types/types";

const returnValuesPage: DocPage = {
  slug: "return-values",

  title: "Return Values",

  description:
    "Functions return values using the `return` statement. Returned values become the result of the function call and may be used anywhere an expression is allowed.",

  keywords: [
    "return",
    "return values",
    "functions",
    "return statement",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "The `return` statement ends a function and optionally produces a value for the caller.",
    },

    {
      type: "section",

      id: "returning-values",

      title: "Returning Values",

      description:
        "Functions may return a value by using the `return` statement. The returned value becomes the result of the function call.",
    },

    {
      type: "example",

      title: "Returning a Value",

      code: `fn square(value: N) -> N {

    return value * value

}`,
    },

    {
      type: "section",

      id: "functions-without-return-types",

      title: "Functions Without Return Types",

      divider: true,

      description:
        "Functions that do not declare a return datatype are not required to return a value. They may omit the `return` statement entirely or use it without returning a value.",
    },

    {
      type: "example",

      title: "Function Without a Return Value",

      code: `fn greet() {

    print("Hello")

}`,
    },

    {
      type: "note",

      title: "Returning Ends Execution",

      content:
        "As soon as a `return` statement is executed, the function immediately stops executing and control returns to the caller.",
    },

    {
      type: "see-also",

      slugs: [
        "return-type-enforcement",
        "early-returns",
        "function-calls",
        "parameters",
      ],
    },
  ],
};

export default returnValuesPage;