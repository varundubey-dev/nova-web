import type { DocPage } from "@/types/types";

const propertyAccessPage: DocPage = {
  slug: "property-access",

  title: "Property Access",

  description:
    "Properties of a map instance are accessed using dot notation. Property access can be freely combined with array indexing to navigate complex data structures.",

  keywords: [
    "property access",
    "dot notation",
    "maps",
    "schemas",
    "arrays",
    "indexing",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use dot notation (`.`) to access properties defined by a schema. Dot notation and array indexing can be combined to access values at any depth.",
    },

    {
      type: "section",

      id: "dot-notation",

      title: "Dot Notation",

      description:
        "Access a property by writing the instance name followed by a period (`.`) and the property's name.",
    },

    {
      type: "example",

      title: "Accessing a Property",

      code: `user.name`,
    },

    {
      type: "section",

      id: "nested-properties",

      title: "Nested Properties",

      divider: true,

      description:
        "When a property contains another map instance, dot notation can be chained to access properties within nested schemas.",
    },

    {
      type: "example",

      title: "Accessing Nested Properties",

      code: `user.address.city`,
    },

    {
      type: "section",

      id: "combining-with-arrays",

      title: "Combining with Arrays",

      divider: true,

      description:
        "Property access and array indexing work together seamlessly, allowing navigation through arrays of maps and maps containing arrays.",
    },

    {
      type: "example",

      title: "Accessing Properties Inside Arrays",

      code: `users[0].name

user.skills[0]`,
    },

    {
      type: "note",

      title: "Access Chains",

      content:
        "Property access and array indexing may be combined in any order, allowing complex nested structures to be traversed naturally.",
    },

    {
      type: "see-also",

      slugs: [
        "map-schemas",
        "creating-instances",
        "nested-schemas",
        "arrays-of-maps",
        "array-indexing",
        "property-mutation",
      ],
    },
  ],
};

export default propertyAccessPage;