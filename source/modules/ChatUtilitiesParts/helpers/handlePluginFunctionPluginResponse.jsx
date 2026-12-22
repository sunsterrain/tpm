export const handlePluginFunctionPluginResponse = ({
  pluginFunction,
  pluginResponse,
}) => {
  const matches = pluginFunction.outputType === "content_blocks";
  if (pluginResponse?._TM_CUSTOM_OUTPUT && !matches) {
    if (pluginResponse?.type === "markdown")
      return {
        outputType: "render_markdown",
        response: pluginResponse?.data,
      };
    if (pluginResponse?.type === "html")
      return {
        outputType: "render_html",
        response: pluginResponse.data?.source,
      };
  }
  return {
    outputType: pluginFunction.outputType || "respond_to_ai",
    response: pluginResponse,
  };
};
