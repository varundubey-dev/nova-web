import type { DocPage } from "@/types/types";

const parametersPage: DocPage = {
  slug: "parameters",

  title: "Parameters",

  description:
    "Parameters define the values a function accepts when it is called. Every parameter has a declared datatype, and every argument passed to the function must satisfy that datatype.",

  keywords: [
    "parameters",
    "arguments",
    "functions",
    "datatype",
    "function parameters",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Parameters allow functions to receive values from the caller. A function may declare zero or more typed parameters.",
    },

    {
      type: "section",

      id: "declaring-parameters",

      title: "Declaring Parameters",

      description:
        "Parameters are declared inside a function's parentheses. Each parameter specifies a name followed by its datatype.",
    },

    {
      type: "example",

      title: "Single Parameter",

      code: `fn greet(name: S) {

    print(name)

}`,
    },

    {
      type: "example",

      title: "Multiple Parameters",

      code: `fn add(
    a: N,
    b: N
) -> N {

    return a + b

}`,
    },

    {
      type: "section",

      id: "argument-validation",

      title: "Argument Validation",

      divider: true,

      description:
        "When a function is called, every argument is validated against its corresponding parameter datatype. Passing an incompatible value results in an error.",
    },

    {
      type: "example",

      title: "Invalid Argument",

      code: `greet(10)`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "note",

      title: "Arguments and Parameters",

      content:
        "Parameters are declared in the function definition, while arguments are the values supplied when the function is called.",
    },

    {
      type: "see-also",

      slugs: [
        "function-declarations",
        "function-calls",
        "return-values",
      ],
    },
  ],
};

export default parametersPage;