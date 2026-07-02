import type { DocPage } from "@/types/types";

const arraysOfMapsPage: DocPage = {
  slug: "arrays-of-maps",

  title: "Arrays of Maps",

  description:
    "Arrays of maps allow multiple instances of the same schema to be stored in a single collection. This is useful for representing lists of structured data while preserving type safety for every element.",

  keywords: [
    "arrays of maps",
    "schema arrays",
    "collections",
    "maps",
    "schemas",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "An array can store map instances just as it stores primitive values. Every element must conform to the schema declared for the array.",
    },

    {
      type: "section",

      id: "declaring-arrays-of-maps",

      title: "Declaring Arrays of Maps",

      description:
        "Use a schema name as the array's datatype. Every element within the array must be a valid instance of that schema.",
    },

    {
      type: "example",

      title: "Array of User Instances",

      code: `User: M = {
    name: S,
    age: N
}

users: [User] = [
    {
        name = "Varun",
        age = 19
    },

    {
        name = "Nova",
        age = 21
    }
]`,
    },

    {
      type: "section",

      id: "nested-arrays-of-maps",

      title: "Nested Arrays of Maps",

      divider: true,

      description:
        "Arrays of maps can themselves be nested, allowing collections of collections while preserving the schema of every map instance.",
    },

    {
      type: "example",

      title: "Nested Array of User Instances",

      code: `groups: [[User]]`,
    },

    {
      type: "note",

      title: "Type Safety",

      content:
        "Every map stored in the array is validated against the referenced schema. This guarantees that each element has the expected structure and property datatypes.",
    },

    {
      type: "see-also",

      slugs: [
        "map-schemas",
        "creating-instances",
        "nested-schemas",
        "arrays",
        "nested-arrays",
      ],
    },
  ],
};

export default arraysOfMapsPage;