import type { ModelResponseGenerator } from "../ModelResponseGenerator.ts";
import { getMessageText } from "../../conversation/messageText.ts";
import { v4 as uuidv4 } from "uuid";

/** Adds the next message the user queued while the reply was running, after the chosen delay. */
export async function sendNextQueuedMessage(
  generator: ModelResponseGenerator,
  queueDelaySeconds: number,
) {
  const message = {
    ...generator.remainingQueuedMessages.shift(),
    uuid: uuidv4(),
    createdAt: new Date(),
  };
  const messageText = getMessageText(message.content);
  const mentionedAgentName = messageText.match(/@\[([^\]]+)\]/)?.[1];
  const mentionedAgent =
    mentionedAgentName && (await generator.getAgentByName!(mentionedAgentName));
  if (mentionedAgent) {
    message.inlineCharacterInfo = {
      id: mentionedAgent.id,
      title: mentionedAgent.title,
    };
  }
  generator._sendEvent("queuedMessagesChanged", generator.remainingQueuedMessages);
  generator._sendEvent("messagesAdded", [message]);
  if (queueDelaySeconds > 0) {
    await new Promise<any>((resolve) =>
      setTimeout(resolve, 1000 * Math.min(queueDelaySeconds, 120)),
    );
  }
  return message;
}
