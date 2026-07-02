import type { DocPage } from "@/types/types";

const functionDeclarationsPage: DocPage = {
  slug: "function-declarations",

  title: "Function Declarations",

  description:
    "Function declarations define reusable blocks of code that can be executed whenever they are called. Functions are declared using the `fn` keyword and may optionally accept parameters and return values.",

  keywords: [
    "functions",
    "function declaration",
    "fn",
    "declaration",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Functions allow behavior to be organized into reusable units. Once declared, a function can be called from anywhere within the program.",
    },

    {
      type: "section",

      id: "declaring-functions",

      title: "Declaring Functions",

      description:
        "Functions are declared using the `fn` keyword followed by the function name, an optional parameter list, and a function body.",
    },

    {
      type: "example",

      title: "Basic Function",

      code: `fn greet() {

    print("Hello")

}`,
    },

    {
      type: "section",

      id: "forward-declarations",

      title: "Declaration Resolution",

      divider: true,

      description:
        "Function declarations are resolved before program execution begins. This allows a function to be called before its declaration appears in the source code.",
    },

    {
      type: "example",

      title: "Calling Before Declaration",

      code: `greet()

fn greet() {

    print("Hello")

}`,
    },

    {
      type: "note",

      title: "Reusable Code",

      content:
        "A function declaration defines behavior only once. The same function may be invoked any number of times throughout a program.",
    },

    {
      type: "see-also",

      slugs: [
        "function-calls",
        "parameters",
        "return-values",
        "function-scope",
      ],
    },
  ],
};

export default functionDeclarationsPage;