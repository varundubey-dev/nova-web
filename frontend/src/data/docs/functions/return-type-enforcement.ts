import type { DocPage } from "@/types/types";

const returnTypeEnforcementPage: DocPage = {
  slug: "return-type-enforcement",

  title: "Return Type Enforcement",

  description:
    "When a function declares a return datatype, NOVA ensures that every execution path returns a compatible value. This guarantees that callers always receive the expected datatype.",

  keywords: [
    "return type",
    "return type enforcement",
    "functions",
    "return",
    "datatype",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Functions with a declared return datatype must always return a compatible value before they finish executing.",
    },

    {
      type: "section",

      id: "declared-return-types",

      title: "Declared Return Types",

      description:
        "A function that specifies a return datatype is required to terminate by returning a value compatible with that datatype or `null`.",
    },

    {
      type: "example",

      title: "Valid Return Type",

      code: `fn add(a: N, b: N) -> N {

    return a + b

}`,
    },

    {
      type: "section",

      id: "missing-return-value",

      title: "Missing Return Value",

      divider: true,

      description:
        "If a function with a declared return datatype reaches the end of its body without returning a value, NOVA reports an error.",

    },

    {
      type: "example",

      title: "Function Without a Return",

      code: `fn add(a: N, b: N) -> N {

}`,

      result: {
        label: "Runtime Error",
        content: "Function 'add' must return a value.",
      },
    },

    {
      type: "note",

      title: "Guaranteed Return Values",

      content:
        "Return type enforcement ensures that every successful call to a typed function produces a value compatible with its declared return datatype.",
    },

    {
      type: "see-also",

      slugs: [
        "return-values",
        "early-returns",
        "parameters",
        "function-declarations",
      ],
    },
  ],
};

export default returnTypeEnforcementPage;