import type { DocPage } from "@/types/types";

const loopVariablesPage: DocPage = {
  slug: "loop-variables",

  title: "Loop Variables",

  description:
    "Loop variables are automatically declared by the runtime for each iteration of a `for` loop. They represent the current value being processed and exist only within the loop body.",

  keywords: [
    "loop variables",
    "for loop",
    "iteration",
    "scope",
    "runtime",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Loop variables do not need to be declared manually. NOVA automatically creates them for each iteration and removes them when the loop ends.",
    },

    {
      type: "section",

      id: "automatic-declaration",

      title: "Automatic Declaration",

      description:
        "The variable introduced by a `for` loop is automatically declared by the runtime before each iteration. It represents the current value produced by the iterable.",
    },

    {
      type: "example",

      title: "Range Loop Variable",

      code: `for i in 0..5 {

    print(i)

}`,
    },

    {
      type: "section",

      id: "scope",

      title: "Variable Scope",

      divider: true,

      description:
        "Loop variables exist only within the loop body. Once the loop finishes executing, they go out of scope and are no longer accessible.",
    },

    {
      type: "example",

      title: "Accessing a Loop Variable Outside the Loop",

      code: `for i in 0..5 {

    print(i)

}

print(i)`,

      result: {
        label: "Runtime Error",
        content: "Variable 'i' is not declared.",
      },
    },

    {
      type: "note",

      title: "No Manual Declaration Required",

      content:
        "Unlike regular variables, loop variables are created automatically by the runtime. They should not be declared separately before the loop.",
    },

    {
      type: "see-also",

      slugs: [
        "range-loops",
        "array-iteration",
        "loop-scope",
        "variables",
      ],
    },
  ],
};

export default loopVariablesPage;