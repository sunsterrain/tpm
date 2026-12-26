import type { Message } from "../../../shared/types";
export const getResponsesOutputItemId = (message: Message) => {
  const content = Array.isArray(message?.content) ? message.content : null;
  return (
    message?.output_item_id ||
    message?.id ||
    content?.find((item: any) => item.output_item_id)?.output_item_id ||
    content?.find((item: any) => item.id)?.id
  );
};
