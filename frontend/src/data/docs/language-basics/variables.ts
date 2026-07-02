import type { DocPage } from "@/types/types";

const variablesPage: DocPage = {
  slug: "variables",

  title: "Variables",

  description:
    "Variables are named storage locations used to hold data during program execution. Every variable in NOVA is declared with a datatype, ensuring values remain type-safe throughout their lifetime.",

  keywords: [
    "variables",
    "declaration",
    "assignment",
    "reassignment",
    "initialization",
    "types",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Variables are mutable by default. Once declared, they can be assigned new values as long as those values match their declared datatype.",
    },

    {
      type: "section",

      id: "declaration",

      title: "Variable Declaration",

      description:
        "Variables are declared using a name followed by a datatype. They may be initialized immediately or assigned a value later.",
    },

    {
      type: "example",

      title: "Declaration With Assignment",

      description: "Assign an initial value when declaring a variable.",

      code: `name: S = "Varun"

age: N = 19`,
    },

    {
      type: "example",

      title: "Declaration Without Assignment",

      description: "Declare a variable first and assign a value later.",

      code: `name: S

age: N`,
    },

    {
      type: "example",

      title: "Assignment After Declaration",

      description:
        "Variables declared without an initial value can be assigned later.",

      code: `name = "Varun"

age = 19`,
    },

    {
      type: "section",

      id: "uninitialized-variables",

      title: "Uninitialized Variables",

      divider: true,

      description:
        "Variables declared without an initial value remain uninitialized until a value is assigned. Accessing them before initialization results in a runtime error.",
    },

    {
      type: "example",

      title: "Accessing an Uninitialized Variable",

      code: `name: S

print(name)`,

      result: {
        label: "Runtime Error",
        content: "Variable 'name' accessed before initialization.",
      },
    },

    {
      type: "section",

      id: "assignment",

      title: "Variable Assignment",

      divider: true,

      description:
        "Variables may be reassigned throughout their lifetime. Every assigned value must match the variable's declared datatype.",
    },

    {
      type: "example",

      title: "Valid Reassignment",

      code: `age: N = 19

age = 20`,
    },

    {
      type: "example",

      title: "Invalid Reassignment",

      description: "Assigning a value of a different datatype is not allowed.",

      code: `name: S = "Varun"

name = 100`,

      result: {
        label: "Runtime Error",
        content: "Datatype mismatch.",
      },
    },

    {
      type: "note",

      title: "Type Safety",

      content:
        "Once declared, a variable's datatype cannot change. Every subsequent assignment is validated against its declared type.",
    },

    {
      type: "see-also",

      slugs: ["primitive-types", "constants", "expressions"],
    },
  ],
};

export default variablesPage;
