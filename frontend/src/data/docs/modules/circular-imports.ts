import type { DocPage } from "@/types/types";

const circularImportsPage: DocPage = {
  slug: "circular-imports",

  title: "Circular Imports",

  description:
    "A circular import occurs when two or more modules depend on one another during import resolution. NOVA detects circular dependencies before execution and prevents the program from compiling.",

  keywords: [
    "circular imports",
    "circular dependency",
    "modules",
    "imports",
    "module resolution",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Circular module dependencies are detected before execution begins. Programs containing circular imports cannot be compiled.",
    },

    {
      type: "section",

      id: "circular-dependencies",

      title: "Circular Dependencies",

      description:
        "A circular dependency occurs when an imported module directly or indirectly imports the original module, creating an import cycle.",
    },

    {
      type: "example",

      title: "Circular Import",

      code: `// a.nova

import b

// b.nova

import a`,

      result: {
        label: "Compilation Error",
        content: "Circular module dependency detected.",
      },
    },

    {
      type: "note",

      title: "Why Circular Imports Are Rejected",

      content:
        "Circular dependencies prevent NOVA from constructing a complete module graph before execution. Detecting these cycles during compilation ensures every module can be resolved safely.",
    },

    {
      type: "see-also",

      slugs: [
        "imports",
        "module-resolution",
        "module-paths",
        "exports",
      ],
    },
  ],
};

export default circularImportsPage;