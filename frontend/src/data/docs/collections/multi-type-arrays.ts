import type { DocPage } from "@/types/types";

const multiTypeArraysPage: DocPage = {
  slug: "multi-type-arrays",

  title: "Multi-Type Arrays",

  description:
    "Multi-type arrays allow a collection to store values belonging to multiple predefined datatypes. Every element must match one of the permitted types declared for the array.",

  keywords: [
    "multi-type arrays",
    "arrays",
    "collections",
    "multiple types",
    "union types",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Multi-type arrays provide flexibility while remaining type-safe. Instead of accepting any value, they restrict elements to a specific set of allowed datatypes.",
    },

    {
      type: "section",

      id: "declaration",

      title: "Declaring Multi-Type Arrays",

      description:
        "Specify multiple datatypes inside the array declaration. Every element must belong to one of the declared types.",
    },

    {
      type: "example",

      title: "Multiple Allowed Datatypes",

      code: `mixed: [N, S] = [
    1,
    "hello"
]`,
    },

    {
      type: "section",

      id: "validation",

      title: "Type Validation",

      divider: true,

      description:
        "When an element is added to a multi-type array, NOVA verifies that its datatype matches one of the permitted datatypes. Values outside the allowed set produce an error.",
    },

    {
      type: "example",

      title: "Invalid Element",

      code: `mixed: [N, S] = [
    true
]`,

      result: {
        label: "Runtime Error",
        content: "Invalid datatype inside array.",
      },
    },

    {
      type: "note",

      title: "Choosing Between Array Types",

      content:
        "Use typed arrays when every element should share the same datatype. Use multi-type arrays only when a collection genuinely needs to store more than one predefined datatype.",
    },

    {
      type: "see-also",

      slugs: [
        "arrays",
        "typed-arrays",
        "nested-arrays",
        "primitive-types",
      ],
    },
  ],
};

export default multiTypeArraysPage;