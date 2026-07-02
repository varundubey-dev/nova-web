import type { DocPage } from "@/types/types";

const exportsPage: DocPage = {
  slug: "exports",

  title: "Exports",

  description:
    "Exports make declarations available to other modules. Only declarations marked with the `export` keyword can be imported from outside the module.",

  keywords: [
    "exports",
    "export",
    "modules",
    "functions",
    "constants",
    "schemas",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "By default, declarations are private to their module. Use `export` to make them accessible from other modules.",
    },

    {
      type: "section",

      id: "exporting-declarations",

      title: "Exporting Declarations",

      description:
        "Place the `export` keyword before a declaration to make it available for import in other modules.",
    },

    {
      type: "example",

      title: "Exporting a Function",

      code: `export fn greet() {

    print("Hello")

}`,
    },

    {
      type: "section",

      id: "module-visibility",

      title: "Module Visibility",

      divider: true,

      description:
        "Only exported declarations are visible outside the module. Declarations without the `export` keyword remain private and cannot be imported.",
    },

    {
      type: "section",

      id: "exporting-constants",

      title: "Exporting Constants",

      divider: true,

      description:
        "Constants may also be exported and accessed from other modules after importing the module.",
    },

    {
      type: "example",

      title: "Exporting a Constant",

      code: `export PI:: N = 3.1415926535

import math

print(
    math.PI
)`,
    },

    {
      type: "section",

      id: "exporting-schemas",

      title: "Exporting Schemas",

      divider: true,

      description:
        "Schemas can be exported just like functions and constants, allowing them to be shared across multiple modules.",
    },

    {
      type: "example",

      title: "Exporting a Schema",

      code: `export User: M = {
    name: S,
    age: N
}

import User from models.user

person: User = {

    name = "Nova"
    age = 1

}`,
    },

    {
      type: "note",

      title: "Public API",

      content:
        "Only export declarations that are intended to be used by other modules. Keeping implementation details private helps create clear module boundaries.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "selective-imports",
        "module-resolution",
      ],
    },
  ],
};

export default exportsPage;