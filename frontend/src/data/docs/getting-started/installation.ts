import type { DocPage } from "@/types/types";

const installationPage: DocPage = {
  slug: "installation",

  title: "Installation",

  description:
    "NOVA is distributed through PyPI and can be installed using pip. Once installed, the `nova` command becomes available from your terminal.",

  keywords: [
    "installation",
    "install",
    "pip",
    "python",
    "setup",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Install NOVA using pip, verify the installation and run your first program in just a few commands.",
    },

    {
      type: "section",

      id: "requirements",

      title: "Requirements",

      description:
        "Before installing NOVA, ensure your system meets the following requirements.",
    },

    {
      type: "table",

      title: "System Requirements",

      columns: ["Requirement", "Version"],

      rows: [
        ["Python", "3.8 or later"],
        ["pip", "Latest recommended version"],
        ["Operating System", "Windows, macOS or Linux"],
      ],
    },

    {
      type: "section",

      id: "installing",

      title: "Install NOVA",

      divider: true,

      description:
        "Install the latest stable release directly from PyPI using pip.",
    },

    {
      type: "example",

      code: `pip install nova-lang`,

      result: {
        label: "Command",
        content: "Installs the latest stable version of NOVA.",
      },
    },

    {
      type: "section",

      id: "verify-installation",

      title: "Verify the Installation",

      divider: true,

      description:
        "After installation, confirm that the NOVA CLI is available by checking its version.",
    },

    {
      type: "example",

      code: `nova --version`,
    },

    {
      type: "section",

      id: "running-programs",

      title: "Run Your First Program",

      divider: true,

      description:
        "Create a file named `hello.nova` and write the following program.",
    },

    {
      type: "example",

      title: "hello.nova",

      code: `print("Hello, World!")`,
    },

    {
      type: "example",

      title: "Run the Program",

      code: `nova hello.nova`,

      result: {
        label: "Output",
        content: "Hello, World!",
      },
    },

    {
      type: "note",

      title: "Need More Installation Options?",

      content:
        "The Download page includes installation from source, release downloads, system requirements and links to PyPI and GitHub.",
    },

    {
      type: "see-also",

      slugs: [
        "hello-world",
        "quick-start",
      ],
    },
  ],
};

export default installationPage;