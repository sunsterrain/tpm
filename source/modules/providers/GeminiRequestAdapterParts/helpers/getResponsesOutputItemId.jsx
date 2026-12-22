export const getResponsesOutputItemId = (message) => {
  const content = Array.isArray(message?.content) ? message.content : null;
  return (
    message?.output_item_id ||
    message?.id ||
    content?.find((item) => item.output_item_id)?.output_item_id ||
    content?.find((item) => item.id)?.id
  );
};
