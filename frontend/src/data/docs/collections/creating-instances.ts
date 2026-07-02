import type { DocPage } from "@/types/types";

const creatingInstancesPage: DocPage = {
  slug: "creating-instances",

  title: "Creating Instances",

  description:
    "Map instances are concrete objects created from a schema. Every instance must follow the structure defined by its schema, ensuring all required properties are present and correctly typed.",

  keywords: [
    "map instances",
    "schema instances",
    "objects",
    "structured data",
    "schemas",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A schema defines the structure of an object, while a map instance stores the actual data. Every instance is validated against its schema during creation.",
    },

    {
      type: "section",

      id: "declaring-instances",

      title: "Creating a Map Instance",

      description:
        "Declare a variable using a schema as its datatype, then initialize it by assigning values to each property.",
    },

    {
      type: "example",

      title: "Creating an Instance",

      code: `User: M = {
    name: S,
    age: N,
    isCoder: B
}

user: User = {
    name = "Varun",
    age = 19,
    isCoder = true
}`,
    },

    {
      type: "section",

      id: "required-properties",

      title: "Required Properties",

      divider: true,

      description:
        "Every required property defined by the schema must be provided when creating an instance. Omitting a required property results in a validation error.",
    },

    {
      type: "example",

      title: "Missing Required Property",

      code: `User: M = {
    name: S,
    age: N
}

user: User = {
    name = "Varun"
}`,

      result: {
        label: "Runtime Error",
        content: "Missing required property 'age'.",
      },
    },

    {
      type: "section",

      id: "property-validation",

      title: "Property Validation",

      divider: true,

      description:
        "Every property value is validated against the datatype declared in the schema. Assigning an incompatible datatype prevents the instance from being created.",
    },

    {
      type: "example",

      title: "Invalid Property Type",

      code: `User: M = {
    name: S,
    age: N
}

user: User = {
    name = "Varun",
    age = "nineteen"
}`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "section",

      id: "unknown-properties",

      title: "Unknown Properties",

      divider: true,

      description:
        "Only properties declared in the schema may appear in a map instance. Additional properties are rejected during validation.",
    },

    {
      type: "example",

      title: "Unknown Property",

      code: `User: M = {
    name: S,
    age: N
}

user: User = {
    name = "Varun",
    age = 19,
    city = "Mumbai"
}`,

      result: {
        label: "Runtime Error",
        content: "Unknown property 'city'.",
      },
    },

    {
      type: "note",

      title: "Schema Validation",

      content:
        "Schema validation occurs when a map instance is created, ensuring every object has the expected structure before it can be used elsewhere in the program.",
    },

    {
      type: "see-also",

      slugs: [
        "map-schemas",
        "optional-properties",
        "nested-schemas",
        "property-access",
        "property-mutation",
      ],
    },
  ],
};

export default creatingInstancesPage;