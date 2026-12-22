import * as Lodash from "lodash";
import { pickOutputSettings } from "../../ChatUtilities.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { trackVercelEvent } from "../../Account.jsx";
export async function appendReplyAndSubmit2(
  {
    automaticTitle,
    callback,
    callback10,
    callback13,
    callback17,
    callback19,
    callback21,
    callback30,
    callback31,
    callback32,
    callback40,
    callback9,
    chatController,
    chatID,
    chatTitle,
    fallbackCharacter,
    fallbackModel,
    isTemporaryChat,
    matches7,
    matches8,
    messages,
    modelInfo,
    onNewChatPersisted,
    onTemporaryChatStarted,
    persisted,
    selectedMultimodelIDs,
    setPersisted,
    setState,
    streaming3,
    value26,
  },
  text5,
  { queuedMessages, attachments } = {},
) {
  let list;
  if (!persisted) {
    setPersisted(true);
    if (isTemporaryChat) await onTemporaryChatStarted(chatID);
    else {
      callback9();
      setState(chatID);
      await onNewChatPersisted({
        id: chatID,
        model: fallbackModel,
        modelInfo: Lodash.default.pick(modelInfo, ["title", "id", "iconUrl"]),
        character: fallbackCharacter
          ? Lodash.default.pick(fallbackCharacter, ["id", "title", "avatarURL"])
          : null,
        chatParams: value26,
        selectedMultimodelIDs,
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date(),
        syncedAt: null,
      });
    }
  }
  await chatController.saveAttachments(attachments);
  let pickOutputSettingsResult = pickOutputSettings(value26) || {},
    callback6 = (value6) => ({
      ...value6,
      outputSettings: pickOutputSettingsResult,
    }),
    callback6Result = callback6({
      ...(typeof text5 == "string"
        ? {
            role: "user",
            content: text5,
          }
        : text5),
      uuid: uuidv4(),
      createdAt: new Date(),
    });
  queuedMessages = queuedMessages?.map(callback6);
  let value14 = chatController.getMainChatGenerator();
  if (value14) {
    if (value14.canQueueDuringGeneration) {
      [callback6Result, ...(queuedMessages || [])].forEach((item) => {
        value14.addToQueue(item);
      });
      trackVercelEvent("queue-message");
    }
    return;
  }
  let items = [...(persisted ? [] : callback21()), ...messages];
  callback19();
  if (matches7) {
    if (matches8) {
      let callback30Result = callback30();
      for (let item of (list = structuredClone([...items]))[list.length - 1]
        .responses) {
        if (callback30Result[item.id]) {
          [callback6Result, ...(queuedMessages || [])].forEach((item2) => {
            callback30Result[item.id].addToQueue(item2);
          });
          continue;
        }
        item.messages = [
          ...(item.messages || []),
          {
            ...callback6Result,
            uuid: uuidv4(),
          },
        ];
      }
    } else list = [...items, callback6Result];
    callback(list);
    callback31(list, {
      queuedMessages,
    });
  } else {
    callback((list = [...items, callback6Result]));
    callback32(list, {
      queuedMessages,
    });
  }
  !chatTitle && automaticTitle && callback40(list);
  if (matches8) callback13();
  else {
    var list2;
    list2 = list;
    setTimeout(() => {
      let role = list2[list2.length - 1]?.role;
      (role !== "user" && streaming3) ||
        ((value6 = "end", value15) => {
          let elements = document.querySelectorAll(".response-block"),
            element = elements[elements.length - 1];
          callback10(
            Math.max(
              element?.offsetTop -
                100 +
                (value6 === "end" ? element?.offsetHeight : 0),
              0,
            ),
            true,
            value15,
          );
        })(
          role === "user" ? "end" : "beginning",
          "after_non_streaming_message_" + role,
        );
      callback17();
    }, 200);
  }
}
