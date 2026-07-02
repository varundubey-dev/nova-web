import type { DocPage } from "@/types/types";

const loopScopePage: DocPage = {
  slug: "loop-scope",

  title: "Loop Scope",

  description:
    "Variables declared inside a loop exist only within that loop. Once the loop finishes executing, those variables go out of scope and are no longer accessible.",

  keywords: [
    "loop scope",
    "scope",
    "loops",
    "variables",
    "visibility",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Every loop introduces its own scope. Variables declared within the loop body exist only for the duration of that loop.",
    },

    {
      type: "section",

      id: "declaring-loop-variables",

      title: "Variables Inside Loops",

      description:
        "Variables declared inside a loop are local to the loop body. They cannot be accessed once execution leaves the loop.",
    },

    {
      type: "example",

      title: "Declaring a Loop Variable",

      code: `while true {

    temp: N = 10

}`,
    },

    {
      type: "section",

      id: "scope-lifetime",

      title: "Scope Lifetime",

      divider: true,

      description:
        "After the loop completes, every variable declared inside the loop goes out of scope. Attempting to access one afterwards results in an error.",
    },

    {
      type: "example",

      title: "Accessing a Loop Variable Outside Its Scope",

      code: `while true {

    temp: N = 10

}

print(temp)`,

      result: {
        label: "Runtime Error",
        content: "Variable 'temp' is not declared.",
      },
    },

    {
      type: "note",

      title: "Loop Scopes",

      content:
        "Loop scopes behave the same way as other block scopes in NOVA. Variables declared inside a loop are isolated from the surrounding scope and are automatically discarded when the loop ends.",
    },

    {
      type: "see-also",

      slugs: [
        "block-scope",
        "loop-variables",
        "while-loops",
        "range-loops",
      ],
    },
  ],
};

export default loopScopePage;