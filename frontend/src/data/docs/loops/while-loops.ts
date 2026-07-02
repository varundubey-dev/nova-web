import type { DocPage } from "@/types/types";

const whileLoopsPage: DocPage = {
  slug: "while-loops",

  title: "While Loops",

  description:
    "While loops repeatedly execute a block of code as long as a condition evaluates to `true`. The condition is checked before every iteration.",

  keywords: [
    "while",
    "while loop",
    "loops",
    "iteration",
    "control flow",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "A while loop continues executing until its condition becomes `false`. If the condition is initially `false`, the loop body is never executed.",
    },

    {
      type: "section",

      id: "syntax",

      title: "Syntax",

      description:
        "A while loop consists of a Boolean condition followed by the block of code that should be executed repeatedly.",
    },

    {
      type: "example",

      title: "Basic While Loop",

      code: `i: N = 0

while i < 5 {

    print(i)

    i = i + 1

}`,
    },

    {
      type: "section",

      id: "conditions",

      title: "Loop Conditions",

      divider: true,

      description:
        "The loop condition must evaluate to a Boolean value. Variables, comparison expressions, and logical expressions may all be used as conditions.",
    },

    {
      type: "example",

      title: "Valid Conditions",

      code: `while isRunning {

}

while age < 18 {

}`,
    },

    {
      type: "example",

      title: "Invalid Condition",

      code: `while 10 {

}`,

      result: {
        label: "Runtime Error",
        content: "Condition must evaluate to a Boolean value.",
      },
    },

    {
      type: "note",

      title: "Avoid Infinite Loops",

      content:
        "Ensure that the loop condition can eventually become `false`. Otherwise, the loop will continue executing indefinitely.",
    },

    {
      type: "see-also",

      slugs: [
        "range-loops",
        "break",
        "continue",
        "loop-scope",
        "conditional-statements",
      ],
    },
  ],
};

export default whileLoopsPage;