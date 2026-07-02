import type { DocPage } from "@/types/types";

const conditionalStatementsPage: DocPage = {
  slug: "conditional-statements",

  title: "Conditional Statements",

  description:
    "Conditional statements allow a program to execute different blocks of code based on whether a condition evaluates to `true` or `false`.",

  keywords: [
    "if",
    "else",
    "else if",
    "conditional",
    "condition",
    "branching",
  ],

  blocks: [
    {
      type: "hero",

      summary:
        "Conditional statements evaluate a Boolean expression and execute the appropriate block of code based on the result.",
    },

    {
      type: "section",

      id: "if-statements",

      title: "If Statements",

      description:
        "An `if` statement executes its block only when the condition evaluates to `true`.",
    },

    {
      type: "example",

      title: "Basic If Statement",

      code: `age: N = 20

if age >= 18 {
    print("Adult")
}`,
    },

    {
      type: "section",

      id: "conditions",

      title: "Conditions",

      divider: true,

      description:
        "Every condition must evaluate to a Boolean value. Variables, comparison expressions, and logical expressions may all be used as conditions.",
    },

    {
      type: "example",

      title: "Valid Conditions",

      code: `if isAdmin {

}

if age >= 18 && citizen {

}`,
    },

    {
      type: "example",

      title: "Invalid Condition",

      code: `if 10 {

}`,

      result: {
        label: "Runtime Error",
        content: "Condition must evaluate to a Boolean value.",
      },
    },

    {
      type: "section",

      id: "else-statements",

      title: "Else Statements",

      divider: true,

      description:
        "An `else` block provides an alternative execution path when the preceding condition evaluates to `false`.",
    },

    {
      type: "example",

      title: "If-Else Statement",

      code: `if age >= 18 {

    print("Adult")

}
else {

    print("Minor")

}`,
    },

    {
      type: "section",

      id: "else-if-statements",

      title: "Else If Statements",

      divider: true,

      description:
        "Use `else if` to evaluate additional conditions after a previous condition evaluates to `false`.",

    },

    {
      type: "example",

      title: "Multiple Conditions",

      code: `if score >= 90 {

    print("A")

}
else if score >= 80 {

    print("B")

}
else {

    print("C")

}`,
    },

    {
      type: "section",

      id: "nested-conditionals",

      title: "Nested Conditionals",

      divider: true,

      description:
        "Conditional statements may be nested inside one another to express more complex decision-making logic.",

    },

    {
      type: "example",

      title: "Nested If Statement",

      code: `if age >= 18 {

    if citizen {

        print("Eligible")

    }

}`,
    },

    {
      type: "note",

      title: "Readable Conditions",

      content:
        "Keep conditional expressions focused and easy to read. When conditions become overly complex, consider breaking them into intermediate variables for improved clarity.",
    },

    {
      type: "see-also",

      slugs: [
        "ternary-operator",
        "expressions",
        "block-scope",
        "variable-shadowing",
      ],
    },
  ],
};

export default conditionalStatementsPage;