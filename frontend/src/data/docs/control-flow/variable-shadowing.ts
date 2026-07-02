import type { DocPage } from "@/types/types";

const variableShadowingPage: DocPage = {
  slug: "variable-shadowing",

  title: "Variable Shadowing",

  description:
    "Variable shadowing occurs when a variable declared in an inner scope has the same name as a variable declared in an outer scope. Within the inner scope, the new declaration temporarily hides the outer variable.",

  keywords: [
    "variable shadowing",
    "shadowing",
    "scope",
    "variables",
    "blocks",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Inner scopes may declare variables with the same name as variables in outer scopes. The inner declaration takes precedence until the block ends.",
    },

    {
      type: "section",

      id: "shadowing",

      title: "Shadowing Variables",

      description:
        "Declaring a variable with the same name inside a nested scope creates a new variable. The original variable is temporarily hidden but remains unchanged.",
    },

    {
      type: "example",

      title: "Shadowing an Outer Variable",

      code: `name: S = "Global"

if true {

    name: S = "Local"

    print(name)

}

print(name)`,

      result: {
        label: "Output",
        content: `Local
Global`,
      },
    },

    {
      type: "section",

      id: "scope-behavior",

      title: "How Shadowing Works",

      divider: true,

      description:
        "The inner variable exists only within its own scope. Once execution leaves the block, the inner variable is discarded and the outer variable becomes visible again.",
    },

    {
      type: "note",

      title: "Shadowing vs Reassignment",

      content:
        "Shadowing creates an entirely new variable. It does not modify or overwrite the variable declared in the outer scope.",
    },

    {
      type: "warning",

      title: "Use With Care",

      content:
        "Although shadowing is supported, reusing the same variable name in nested scopes can make code harder to read. Consider choosing a different name unless shadowing clearly improves readability.",
    },

    {
      type: "see-also",

      slugs: [
        "block-scope",
        "variables",
        "conditional-statements",
        "function-scope",
      ],
    },
  ],
};

export default variableShadowingPage;