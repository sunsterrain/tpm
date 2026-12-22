export let isHtmlOrMarkdownToolMessage = (object) =>
  typeof object == "object" &&
  object.role === "tool" &&
  (object.format === "markdown" ||
    object.pluginResponse?.type === "markdown" ||
    object.format === "html" ||
    object.pluginResponse?.type === "html" ||
    object.pluginResponse?.type === "render_markdown" ||
    object.pluginResponse?.type === "render_html");
