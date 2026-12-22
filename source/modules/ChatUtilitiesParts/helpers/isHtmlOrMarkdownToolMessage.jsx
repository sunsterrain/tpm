export const isHtmlOrMarkdownToolMessage = (message) =>
  typeof message == "object" &&
  message.role === "tool" &&
  (message.format === "markdown" ||
    message.pluginResponse?.type === "markdown" ||
    message.format === "html" ||
    message.pluginResponse?.type === "html" ||
    message.pluginResponse?.type === "render_markdown" ||
    message.pluginResponse?.type === "render_html");
