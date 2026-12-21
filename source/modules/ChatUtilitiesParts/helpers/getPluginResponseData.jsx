export let getPluginResponseData = (value2) => {
  let pluginResponse = value2?.pluginResponse;
  return pluginResponse && void 0 === pluginResponse.data
    ? "respond_to_ai" === pluginResponse.type
      ? Array.isArray(value2.content)
        ? {
            content: value2.content,
          }
        : value2.content
      : void 0
    : pluginResponse?.data;
};
