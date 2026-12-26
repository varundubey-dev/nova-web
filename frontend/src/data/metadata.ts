export const METADATA = {
  name: "NOVA",
  version: "v1.1.0",
  author: "Varun Dubey",
  github: "https://github.com/varundubey-dev/nova",
  author_website: "https://varundubey.dev/",
  website: "https://nova.varundubey.dev/",
  pypi: {
    package: "nova-pl",
    url: "https://pypi.org/project/nova-pl/",
  },
} as const;


const SITE_URL = "https://nova.varundubey.dev";

export const PAGE_METADATA = {
  home: {
    title: "NOVA Programming Language | Modern, Statically Typed & Open Source",
    description:
      "Discover NOVA, a modern statically typed programming language focused on simplicity, readability, and learning. Explore its features, examples, and interactive playground.",
    path: "/",
  },

  about: {
    title: "About NOVA | Programming Language",
    description:
      "Learn about NOVA, its goals, design philosophy, and the ideas behind building a simple and readable programming language.",
    path: "/about",
  },

  download: {
    title: "Download NOVA | Install the Programming Language",
    description:
      "Download NOVA, set up its compiler or runtime, and start writing your first NOVA programs.",
    path: "/download",
  },

  examples: {
    title: "NOVA Code Examples | Learn by Programming",
    description:
      "Explore practical NOVA programming examples to understand its syntax, features, and programming concepts.",
    path: "/examples",
  },

  playground: {
    title: "NOVA Playground | Write and Run Code Online",
    description:
      "Experiment with NOVA directly in your browser using the interactive programming playground.",
    path: "/playground",
  },

  releases: {
    title: "NOVA Releases | Versions and Changelog",
    description:
      "Explore NOVA programming language releases, version updates, improvements, and project changes.",
    path: "/releases",
  },

  overview: {
    title: "NOVA Language Overview | Introduction and Concepts",
    description:
      "Get an overview of NOVA, its design, core concepts, and how the programming language works.",
    path: "/language/overview",
  },

  features: {
    title: "NOVA Language Features | Type System and Capabilities",
    description:
      "Explore NOVA programming language features, its type system, language capabilities, and development philosophy.",
    path: "/language/features",
  },

  syntax: {
    title: "NOVA Syntax Reference | Language Grammar",
    description:
      "Learn NOVA syntax, language constructs, expressions, statements, and the rules for writing NOVA programs.",
    path: "/language/syntax",
  },

  builtins: {
    title: "NOVA Built-in Functions | Language Reference",
    description:
      "Explore NOVA built-in functions and language-provided functionality with explanations and examples.",
    path: "/language/builtins",
  },

  stdlib: {
    title: "NOVA Standard Library | Modules and APIs",
    description:
      "Explore the NOVA standard library, its available modules, functions, and programming interfaces.",
    path: "/language/stdlib",
  },

  docs: {
    title: "NOVA Documentation | Programming Language Guide",
    description:
      "Read NOVA documentation, tutorials, syntax references, and guides for learning and using the language.",
    path: "/docs",
  },
} as const;

export function getCanonicalUrl(path: string) {
  return `${SITE_URL}${path}`;
}
