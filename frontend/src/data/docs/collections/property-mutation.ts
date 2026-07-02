import type { DocPage } from "@/types/types";

const propertyMutationPage: DocPage = {
  slug: "property-mutation",

  title: "Property Mutation",

  description:
    "Properties of mutable map instances can be updated after creation. Every assigned value is validated against the property's declared datatype, ensuring the object continues to satisfy its schema.",

  keywords: [
    "property mutation",
    "property assignment",
    "maps",
    "schemas",
    "mutable",
    "immutable",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Properties can be modified using assignment. NOVA validates every assignment to preserve the integrity of the schema.",
    },

    {
      type: "section",

      id: "updating-properties",

      title: "Updating Properties",

      description:
        "Assign a new value to a property using dot notation. The new value replaces the existing value while preserving the structure of the map instance.",
    },

    {
      type: "example",

      title: "Updating a Property",

      code: `user.name = "Nova"`,
    },

    {
      type: "section",

      id: "type-validation",

      title: "Type Validation",

      divider: true,

      description:
        "The assigned value must match the property's declared datatype. Assigning an incompatible value produces a runtime error.",
    },

    {
      type: "example",

      title: "Invalid Property Assignment",

      code: `user.age = "twenty"`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "section",

      id: "immutable-maps",

      title: "Immutable Maps",

      divider: true,

      description:
        "Map instances declared as constants cannot be modified. This restriction also applies to every nested collection and nested map contained within the instance.",
    },

    {
      type: "example",

      title: "Modifying an Immutable Map",

      code: `user:: User = {
    name = "Varun",
    age = 19
}

user.name = "Nova"`,

      result: {
        label: "Runtime Error",
        content: "Cannot modify immutable collection.",
      },
    },

    {
      type: "note",

      title: "Deep Immutability",

      content:
        "When a map is declared as a constant, every nested map and collection inside it also becomes immutable. No part of the object can be modified after initialization.",
    },

    {
      type: "see-also",

      slugs: [
        "property-access",
        "creating-instances",
        "constants",
        "array-mutation",
      ],
    },
  ],
};

export default propertyMutationPage;