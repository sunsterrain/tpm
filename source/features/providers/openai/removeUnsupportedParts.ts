import type { ContentPart } from "../../../shared/types";

/** The message without the content parts the API does not accept; says in the console which ones were left out. */
export function removeUnsupportedParts<Item extends Record<string, any>>(
  message: Item,
  supportedTypes: string[],
): Item {
  if (!Array.isArray(message.content)) return message;
  const parts: ContentPart[] = message.content;
  const supportedParts = parts.filter((part) => supportedTypes.includes(part.type));
  if (supportedParts.length !== parts.length) {
    const unsupportedTypes = parts
      .filter((part) => !supportedTypes.includes(part.type))
      .map((part) => part.type);
    console.warn(`Some content in the message is not supported: ${unsupportedTypes.join(", ")}`);
  }
  return { ...message, content: supportedParts };
}
