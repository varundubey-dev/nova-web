import type { DocPage } from "@/types/types";

const optionalPropertiesPage: DocPage = {
  slug: "optional-properties",

  title: "Optional Properties",

  description:
    "Optional properties allow a schema to define fields that are not required when creating a map instance. They provide flexibility while preserving the overall structure of the schema.",

  keywords: [
    "optional properties",
    "schemas",
    "optional",
    "map instances",
    "properties",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Optional properties are declared using the `?` modifier. They may be omitted during instance creation without violating the schema.",
    },

    {
      type: "section",

      id: "declaring-optional-properties",

      title: "Declaring Optional Properties",

      description:
        "Append `?` to a property name to indicate that the property is optional. Required properties must still be provided when creating an instance.",
    },

    {
      type: "example",

      title: "Schema with an Optional Property",

      code: `User: M = {
    name: S,
    age: N,
    nickname?: S
}`,
    },

    {
      type: "section",

      id: "omitting-optional-properties",

      title: "Omitting Optional Properties",

      divider: true,

      description:
        "Optional properties do not need to be included when creating a map instance. As long as every required property is present, the instance is considered valid.",
    },

    {
      type: "example",

      title: "Without the Optional Property",

      code: `user: User = {
    name = "Varun",
    age = 19
}`,
    },

    {
      type: "section",

      id: "providing-optional-properties",

      title: "Providing Optional Properties",

      divider: true,

      description:
        "Optional properties may also be supplied during instance creation. When provided, their values must satisfy the datatype declared by the schema.",
    },

    {
      type: "example",

      title: "Including the Optional Property",

      code: `user: User = {
    name = "Varun",
    age = 19,
    nickname = "Nova"
}`,
    },

    {
      type: "note",

      title: "Optional Does Not Mean Untyped",

      content:
        "Although an optional property may be omitted, it must still match its declared datatype whenever a value is provided.",
    },

    {
      type: "see-also",

      slugs: [
        "map-schemas",
        "creating-instances",
        "nested-schemas",
        "property-access",
      ],
    },
  ],
};

export default optionalPropertiesPage;