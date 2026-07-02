import type { DocPage } from "@/types/types";

const typedArraysPage: DocPage = {
  slug: "typed-arrays",

  title: "Typed Arrays",

  description:
    "Typed arrays restrict every element to a single datatype. This ensures every value stored in the array is validated, providing predictable and type-safe collections.",

  keywords: [
    "typed arrays",
    "arrays",
    "collections",
    "array types",
    "type safety",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A typed array allows only one datatype for all of its elements. Any value that does not match the declared datatype is rejected.",
    },

    {
      type: "section",

      id: "declaration",

      title: "Declaring Typed Arrays",

      description:
        "A typed array is declared by placing a datatype inside square brackets. Every element added to the array must match that datatype.",
    },

    {
      type: "example",

      title: "Number Array",

      code: `numbers: [N] = [
    1,
    2,
    3
]`,
    },

    {
      type: "example",

      title: "String Array",

      code: `names: [S] = [
    "A",
    "B",
    "C"
]`,
    },

    {
      type: "section",

      id: "type-enforcement",

      title: "Type Enforcement",

      divider: true,

      description:
        "Every element inserted into a typed array is checked against its declared datatype. Mixing different datatypes is not allowed.",
    },

    {
      type: "note",

      title: "Compile-Time Safety",

      content:
        "Typed arrays help prevent accidental insertion of incompatible values, making collections easier to reason about and reducing runtime errors.",
    },

    {
      type: "see-also",

      slugs: [
        "arrays",
        "multi-type-arrays",
        "nested-arrays",
        "array-mutation",
        "primitive-types",
      ],
    },
  ],
};

export default typedArraysPage;