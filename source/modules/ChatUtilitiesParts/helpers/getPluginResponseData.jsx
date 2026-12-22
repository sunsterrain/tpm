export const getPluginResponseData = (message) => {
  const pluginResponse = message?.pluginResponse;
  if (!(pluginResponse && pluginResponse.data === undefined)) {
    return pluginResponse?.data;
  }
  if (pluginResponse.type !== "respond_to_ai") {
    return;
  }
  if (Array.isArray(message.content)) {
    return {
      content: message.content,
    };
  }
  return message.content;
};
