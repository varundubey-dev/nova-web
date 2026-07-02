import type { DocPage } from "@/types/types";

const selectiveImportsPage: DocPage = {
  slug: "selective-imports",

  title: "Selective Imports",

  description:
    "Selective imports allow specific exported declarations to be imported directly into the current scope without importing the entire module.",

  keywords: [
    "selective imports",
    "import from",
    "modules",
    "imports",
    "exports",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Import only the declarations you need. Imported declarations become directly available in the current scope.",
    },

    {
      type: "section",

      id: "importing-declarations",

      title: "Importing Specific Declarations",

      description:
        "Use the `from` syntax to import one or more exported declarations directly from a module.",
    },

    {
      type: "example",

      title: "Importing a Single Declaration",

      code: `import greet from examples.utils`,
    },

    {
      type: "example",

      title: "Importing Multiple Declarations",

      code: `import greet, add, multiply from math`,
    },

    {
      type: "section",

      id: "current-scope",

      title: "Current Scope",

      divider: true,

      description:
        "Declarations imported selectively become available directly in the current scope and can be used without qualifying them with a module name.",
    },

    {
      type: "example",

      title: "Using Imported Declarations",

      code: `greet()

add()

multiply()`,
    },

    {
      type: "section",

      id: "exported-declarations",

      title: "Exported Declarations Only",

      divider: true,

      description:
        "Only declarations that have been exported by a module may be imported. Private declarations remain inaccessible from outside the module.",
    },

    {
      type: "note",

      title: "Selective vs Module Imports",

      content:
        "Selective imports place declarations directly into the current scope, whereas normal imports require members to be accessed through the imported module.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "multiline-imports",
        "aliases",
        "exports",
      ],
    },
  ],
};

export default selectiveImportsPage;