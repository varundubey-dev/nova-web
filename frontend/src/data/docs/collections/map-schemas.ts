import type { DocPage } from "@/types/types";

const mapSchemasPage: DocPage = {
  slug: "map-schemas",

  title: "Map Schemas",

  description:
    "Map schemas define the structure of structured data in NOVA. They specify which properties an object contains and the datatype of each property without storing any actual values.",

  keywords: [
    "schema",
    "map",
    "schemas",
    "structured data",
    "objects",
    "M",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Schemas describe the shape of data. They act as reusable datatypes that ensure every map instance follows the same structure.",
    },

    {
      type: "section",

      id: "declaring-schemas",

      title: "Declaring Schemas",

      description:
        "Schemas are declared using the `M` datatype. Each property defines the property's name and the datatype that values assigned to it must satisfy.",
    },

    {
      type: "example",

      title: "Schema Declaration",

      code: `User: M = {
    name: S,
    age: N,
    isCoder: B
}`,
    },

    {
      type: "section",

      id: "schema-purpose",

      title: "Schema Purpose",

      divider: true,

      description:
        "A schema defines structure only. It does not store values or create objects. Instead, it serves as a reusable datatype for declaring map instances.",
    },

    {
      type: "example",

      title: "Using a Schema as a Datatype",

      code: `user: User

users: [User]

groups: [[User]]`,
    },

    {
      type: "note",

      title: "Reusable Datatypes",

      content:
        "Once declared, a schema name behaves like any built-in datatype and can be used anywhere a datatype is expected, including variables, arrays, nested arrays, function parameters, and return types.",
    },

    {
      type: "see-also",

      slugs: [
        "creating-instances",
        "optional-properties",
        "nested-schemas",
        "arrays-of-maps",
        "property-access",
        "property-mutation",
      ],
    },
  ],
};

export default mapSchemasPage;