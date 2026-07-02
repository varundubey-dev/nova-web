import type { DocPage } from "@/types/types";

const functionScopePage: DocPage = {
  slug: "function-scope",

  title: "Function Scope",

  description:
    "Every function executes within its own runtime scope. Variables declared inside a function are local to that function, while variables from parent scopes remain accessible unless shadowed.",

  keywords: [
    "function scope",
    "scope",
    "functions",
    "variables",
    "shadowing",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Each function creates an independent scope. Local variables exist only while the function is executing and are discarded once it returns.",
    },

    {
      type: "section",

      id: "local-variables",

      title: "Local Variables",

      description:
        "Variables declared inside a function belong only to that function. They cannot be accessed once execution leaves the function.",
    },

    {
      type: "example",

      title: "Declaring a Local Variable",

      code: `fn test() {

    temp: N = 10

}`,
    },

    {
      type: "example",

      title: "Accessing a Local Variable Outside the Function",

      code: `fn test() {

    temp: N = 10

}

print(temp)`,

      result: {
        label: "Runtime Error",
        content: "Variable 'temp' is not declared.",
      },
    },

    {
      type: "section",

      id: "parent-scope",

      title: "Accessing Parent Scope Variables",

      divider: true,

      description:
        "Functions automatically inherit access to variables declared in their parent scopes. These variables may be read directly from within the function body.",
    },

    {
      type: "example",

      title: "Using a Variable from the Parent Scope",

      code: `name: S = "Nova"

fn greet() {

    print(name)

}`,
    },

    {
      type: "section",

      id: "shadowing",

      title: "Variable Shadowing",

      divider: true,

      description:
        "A local variable may use the same name as a variable declared in an outer scope. The local declaration temporarily hides the outer variable while the function executes.",
    },

    {
      type: "example",

      title: "Shadowing an Outer Variable",

      code: `name: S = "Global"

fn test() {

    name: S = "Local"

    print(name)

}`,
    },

    {
      type: "note",

      title: "Function Isolation",

      content:
        "Function-local variables are isolated from the rest of the program, helping prevent accidental modification of variables declared in other scopes.",
    },

    {
      type: "see-also",

      slugs: [
        "block-scope",
        "variable-shadowing",
        "parameters",
        "return-values",
      ],
    },
  ],
};

export default functionScopePage;