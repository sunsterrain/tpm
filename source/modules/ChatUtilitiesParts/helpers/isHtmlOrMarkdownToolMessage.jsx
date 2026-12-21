export let isHtmlOrMarkdownToolMessage = (object) =>
  "object" == typeof object &&
  "tool" === object.role &&
  ("markdown" === object.format ||
    object.pluginResponse?.type === "markdown" ||
    "html" === object.format ||
    object.pluginResponse?.type === "html" ||
    object.pluginResponse?.type === "render_markdown" ||
    object.pluginResponse?.type === "render_html");
