import type { DocPage } from "@/types/types";

const importsPage: DocPage = {
  slug: "imports",

  title: "Imports",

  description:
    "Imports make declarations from another module available to the current module. Entire modules can be imported using the `import` keyword and accessed through dot notation.",

  keywords: [
    "imports",
    "modules",
    "import",
    "module",
    "dot notation",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Importing a module makes its exported declarations available through the module name.",
    },

    {
      type: "section",

      id: "importing-modules",

      title: "Importing Modules",

      description:
        "Import an entire module using the `import` keyword followed by the module name.",
    },

    {
      type: "example",

      title: "Importing a Module",

      code: `import math`,
    },

    {
      type: "section",

      id: "accessing-members",

      title: "Accessing Module Members",

      divider: true,

      description:
        "Members exported by an imported module are accessed using dot notation.",
    },

    {
      type: "example",

      title: "Using an Imported Module",

      code: `import math

math.sqrt(25)`,
    },

    {
      type: "note",

      title: "Module Scope",

      content:
        "Importing a module does not automatically place its exported declarations into the current scope. They remain accessible through the imported module unless selectively imported.",
    },

    {
      type: "see-also",

      slugs: [
        "selective-imports",
        "aliases",
        "exports",
        "module-paths",
        "module-resolution",
      ],
    },
  ],
};

export default importsPage;