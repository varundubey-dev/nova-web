import type { DocPage } from "@/types/types";

const nestedSchemasPage: DocPage = {
  slug: "nested-schemas",

  title: "Nested Schemas",

  description:
    "Nested schemas allow one schema to reference another schema as a property. This makes it possible to model complex, structured data while preserving type safety throughout every level of the object.",

  keywords: [
    "nested schemas",
    "schemas",
    "nested objects",
    "structured data",
    "composition",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Schemas can reference other schemas, allowing large data models to be built from smaller, reusable components.",
    },

    {
      type: "section",

      id: "referencing-schemas",

      title: "Referencing Another Schema",

      description:
        "A schema can use another schema anywhere a datatype is expected. The referenced schema becomes the datatype of that property.",
    },

    {
      type: "example",

      title: "Declaring Nested Schemas",

      code: `Address: M = {
    city: S,
    country: S
}

User: M = {
    name: S,
    address: Address
}`,
    },

    {
      type: "section",

      id: "creating-nested-instances",

      title: "Creating Nested Instances",

      divider: true,

      description:
        "When creating a map instance, nested schema properties are initialized by providing another map that satisfies the referenced schema.",

    },

    {
      type: "example",

      title: "Nested Map Instance",

      code: `user: User = {
    name = "Varun",

    address = {
        city = "Mumbai",
        country = "India"
    }
}`,
    },

    {
      type: "note",

      title: "Schema Composition",

      content:
        "Breaking large schemas into smaller reusable schemas improves readability, encourages reuse, and makes complex data models easier to maintain.",
    },

    {
      type: "see-also",

      slugs: [
        "map-schemas",
        "creating-instances",
        "optional-properties",
        "arrays-of-maps",
        "property-access",
      ],
    },
  ],
};

export default nestedSchemasPage;