import type { DocPage } from "@/types/types";

const moduleResolutionPage: DocPage = {
  slug: "module-resolution",

  title: "Module Resolution",

  description:
    "Before program execution begins, NOVA resolves every imported module and declaration. If a module cannot be found, compilation fails before the program starts.",

  keywords: [
    "module resolution",
    "imports",
    "modules",
    "compiler",
    "resolution",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "All imports are resolved before execution begins, ensuring every referenced module is available before the program runs.",
    },

    {
      type: "section",

      id: "resolution-process",

      title: "Module Resolution",

      description:
        "During compilation, NOVA locates every imported module and makes its exported declarations available before runtime execution begins.",
    },

    {
      type: "section",

      id: "missing-modules",

      title: "Missing Modules",

      divider: true,

      description:
        "If an imported module cannot be located, compilation stops and an error is reported.",
    },

    {
      type: "example",

      title: "Importing a Missing Module",

      code: `import missing`,

      result: {
        label: "Compilation Error",
        content: "Module 'missing' could not be found.",
      },
    },

    {
      type: "note",

      title: "Compile-Time Validation",

      content:
        "Because imports are resolved before execution begins, module resolution errors are detected before any program code is executed.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "module-paths",
        "circular-imports",
        "exports",
      ],
    },
  ],
};

export default moduleResolutionPage;