/** What can happen with the result of a plugin function. */
export const PLUGIN_FUNCTION_OUTPUT_TYPES = [
  {
    value: "respond_to_ai",
    label: {
      id: "Give output to the AI",
    },
  },
  {
    value: "content_blocks",
    label: {
      id: "Give text and files to the AI",
    },
  },
  {
    value: "render_markdown",
    label: {
      id: "Render output as markdown",
    },
  },
  {
    value: "render_html",
    label: {
      id: "Render output as interactive HTML",
    },
  },
  {
    value: "cards",
    label: {
      id: "Render as TypingMind Cards",
    },
  },
];
