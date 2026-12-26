/** What can happen with the result of a plugin function. */
export const PLUGIN_FUNCTION_OUTPUT_TYPES = [
  {
    value: "respond_to_ai",
    label: {
      id: "as3prL" /* Give output to the AI */,
    },
  },
  {
    value: "content_blocks",
    label: {
      id: "DK3lOI" /* Give text and files to the AI */,
    },
  },
  {
    value: "render_markdown",
    label: {
      id: "1WgNFX" /* Render output as markdown */,
    },
  },
  {
    value: "render_html",
    label: {
      id: "lt7xdv" /* Render output as interactive HTML */,
    },
  },
  {
    value: "cards",
    label: {
      id: "FLPgqR" /* Render as TypingMind Cards */,
    },
  },
];
