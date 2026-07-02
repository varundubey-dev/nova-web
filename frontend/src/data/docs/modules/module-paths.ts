import type { DocPage } from "@/types/types";

const modulePathsPage: DocPage = {
  slug: "module-paths",

  title: "Module Paths",

  description:
    "Module paths identify the location of a module within a project. NOVA uses dotted paths that are resolved relative to the project root, without requiring file extensions.",

  keywords: [
    "module paths",
    "imports",
    "modules",
    "project root",
    "resolution",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "NOVA uses dotted module paths instead of file system paths, making imports concise and platform-independent.",
    },

    {
      type: "section",

      id: "dotted-paths",

      title: "Dotted Module Paths",

      description:
        "Local modules are referenced using dot-separated paths rather than directory separators.",
    },

    {
      type: "example",

      title: "Importing a Local Module",

      code: `import greet from examples.utils

import factorial from examples.math`,
    },

    {
      type: "section",

      id: "project-root",

      title: "Project Root Resolution",

      divider: true,

      description:
        "Module paths are resolved relative to the project root. File extensions are omitted when importing modules.",
    },

    {
      type: "example",

      title: "Module Path Resolution",

      code: `examples.utils`,

      result: {
        label: "Resolves To",
        content: `examples/utils.nova`,
      },
    },

    {
      type: "note",

      title: "File Extensions",

      content:
        "Do not include the `.nova` extension when writing module paths. NOVA automatically resolves the corresponding source file.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "module-resolution",
        "selective-imports",
      ],
    },
  ],
};

export default modulePathsPage;