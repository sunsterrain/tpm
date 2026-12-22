export let getPluginResponseData = (value2) => {
  let pluginResponse = value2?.pluginResponse;
  return pluginResponse && pluginResponse.data === undefined
    ? pluginResponse.type === "respond_to_ai"
      ? Array.isArray(value2.content)
        ? {
            content: value2.content,
          }
        : value2.content
      : undefined
    : pluginResponse?.data;
};
