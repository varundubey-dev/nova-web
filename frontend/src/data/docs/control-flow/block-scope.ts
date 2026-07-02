import type { DocPage } from "@/types/types";

const blockScopePage: DocPage = {
  slug: "block-scope",

  title: "Block Scope",

  description:
    "Block scope limits the visibility of variables to the block in which they are declared. Variables created inside a block cannot be accessed once execution leaves that block.",

  keywords: [
    "block scope",
    "scope",
    "visibility",
    "variables",
    "blocks",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Every block creates its own scope. Variables declared inside a block exist only for the lifetime of that block.",
    },

    {
      type: "section",

      id: "declaring-block-variables",

      title: "Variables Inside Blocks",

      description:
        "Variables declared within an `if` block belong exclusively to that block and are not visible outside of it.",
    },

    {
      type: "example",

      title: "Declaring a Block Variable",

      code: `if true {

    message: S = "Hello"

}`,
    },

    {
      type: "section",

      id: "scope-lifetime",

      title: "Scope Lifetime",

      divider: true,

      description:
        "Once execution leaves a block, every variable declared inside that block goes out of scope. Attempting to access it afterwards results in an error.",
    },

    {
      type: "example",

      title: "Accessing a Block Variable Outside Its Scope",

      code: `if true {

    message: S = "Hello"

}

print(message)`,

      result: {
        label: "Runtime Error",
        content: "Variable 'message' is not declared.",
      },
    },

    {
      type: "section",

      id: "outer-scope",

      title: "Accessing Outer Scope Variables",

      divider: true,

      description:
        "Variables declared outside a block remain accessible inside nested blocks. Inner scopes inherit access to variables declared in their parent scopes.",
    },

    {
      type: "example",

      title: "Using an Outer Variable",

      code: `name: S = "Varun"

if true {

    print(name)

}`,
    },

    {
      type: "note",

      title: "Lexical Scoping",

      content:
        "NOVA uses lexical scoping. Variable visibility is determined by where a variable is declared in the source code rather than by the order in which statements execute.",
    },

    {
      type: "see-also",

      slugs: [
        "conditional-statements",
        "variable-shadowing",
        "function-scope",
      ],
    },
  ],
};

export default blockScopePage;