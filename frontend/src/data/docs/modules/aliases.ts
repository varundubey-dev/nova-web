import type { DocPage } from "@/types/types";

const aliasesPage: DocPage = {
  slug: "aliases",

  title: "Aliases",

  description:
    "Aliases allow imported modules and declarations to be referenced using a different name. They are created with the `as` keyword and can improve readability or avoid naming conflicts.",

  keywords: [
    "aliases",
    "as",
    "imports",
    "modules",
    "module aliases",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Use aliases to rename imported modules or declarations without changing their original exported names.",
    },

    {
      type: "section",

      id: "module-aliases",

      title: "Module Aliases",

      description:
        "An imported module may be assigned an alias using the `as` keyword. The alias is then used instead of the original module name.",
    },

    {
      type: "example",

      title: "Aliasing a Module",

      code: `import math as m

m.sqrt(25)`,
    },

    {
      type: "section",

      id: "declaration-aliases",

      title: "Declaration Aliases",

      divider: true,

      description:
        "Selective imports may also be given aliases, allowing imported declarations to be referenced by a different name within the current module.",
    },

    {
      type: "example",

      title: "Aliasing an Imported Declaration",

      code: `import greet as hello from examples.utils

hello()`,
    },

    {
      type: "note",

      title: "When to Use Aliases",

      content:
        "Aliases are useful for shortening long module names, avoiding naming conflicts, or choosing names that better fit the current context.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "selective-imports",
        "multiline-imports",
      ],
    },
  ],
};

export default aliasesPage;