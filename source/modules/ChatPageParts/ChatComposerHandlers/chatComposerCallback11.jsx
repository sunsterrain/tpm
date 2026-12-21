import { handleMessagesMessageUUID } from "../../ChatPage.jsx";
export function chatComposerCallback11(
  { callback, callback27, chatController, messages, trimmed },
  { messageUUID, responseID, responseMessageUUID },
) {
  let found = messages
    .find((message) => message.uuid === messageUUID)
    ?.responses.find((item) => item.id === responseID);
  if (!found) return;
  let index = (found.messages || []).findIndex(
    (item) => item.uuid === responseMessageUUID,
  );
  if (-1 === index) return;
  chatController.setLoading(true);
  let mapped = messages.map((message) =>
    message.uuid === messageUUID
      ? {
          ...message,
          responses: message.responses?.map((response2) => {
            if (response2.id === responseID) {
              let sliced = (response2.messages || []).slice(0, index + 1);
              for (
                ;
                sliced.length > 0 && "user" !== sliced[sliced.length - 1].role;

              )
                sliced.pop();
              return {
                ...response2,
                messages: sliced,
                error: null,
              };
            }
            return response2;
          }),
        }
      : message,
  );
  callback(mapped);
  let messages2 =
      mapped
        .find((item) => item.uuid === messageUUID)
        ?.responses.find((item) => item.id === responseID)?.messages || [],
    items =
      found.combined && !messages2.some((item) => "user" === item.role)
        ? handleMessagesMessageUUID({
            messages: mapped,
            messageUUID,
            finalizePrompt: found.finalizePrompt?.trim() || trimmed,
          })
        : [];
  if (!items.length)
    for (let item of mapped) {
      if (item.uuid === messageUUID) {
        items.push(
          ...(item.responses?.find((response2) => response2.id === responseID)
            ?.messages || []),
        );
        break;
      }
      items.push(item);
    }
  callback27({
    response: found,
    messageUUID,
    historyMessages: items,
  });
  return found;
}
