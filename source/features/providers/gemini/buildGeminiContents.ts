import type { ContentPart, Message } from "../../../shared/types";
import { buildGeminiModelParts } from "./buildGeminiModelParts.ts";
import { buildGeminiUserParts } from "./buildGeminiUserParts.ts";

const CONVERSATION_START = { role: "user", parts: [{ text: "Conversation begins:" }] };

function buildFunctionResponse({
  name,
  parts,
  multimodalFunctionResponseSupported,
}: {
  name: any;
  parts: any;
  multimodalFunctionResponseSupported: boolean;
}) {
  const mediaParts = multimodalFunctionResponseSupported
    ? parts.filter((part: ContentPart) => part.inlineData || part.inline_data)
    : [];
  const functionResponse: any = {
    name,
    response: {
      name,
      content: parts.filter((part: ContentPart) => !mediaParts.includes(part)),
    },
  };
  if (mediaParts.length) {
    functionResponse.parts = mediaParts.map((part: ContentPart) => ({
      inlineData: {
        mimeType: part.inlineData?.mimeType ?? part.inline_data.mime_type,
        data: part.inlineData?.data ?? part.inline_data.data,
      },
    }));
  }
  return { functionResponse };
}

/** Gemini wants the results of tools that ran together in one entry. */
function joinNeighbouringFunctionResponses(contents: any) {
  return contents
    .map((content: any, index: number) => {
      const nextContent = contents[index + 1];
      if (content.parts[0]?.functionResponse && nextContent?.parts[0]?.functionResponse) {
        nextContent.parts.push(...content.parts);
        return null;
      }
      return content;
    })
    .filter(Boolean);
}

export async function buildGeminiContents({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported,
}: {
  messages: Message[];
  cacheController: any;
  blobStorageController: any;
  pdfSupported: boolean;
  multimodalFunctionResponseSupported: boolean;
}) {
  const contents = await Promise.all(
    messages.map(async (message: Message, index: number) => {
      if (message.role === "assistant") {
        const parts = await buildGeminiModelParts({
          message,
          cacheController,
          blobStorageController,
        });
        const answer = { role: "model", parts: [...parts] };
        return index === 0 ? [structuredClone(CONVERSATION_START), answer] : [answer];
      }
      const parts = await buildGeminiUserParts({
        message,
        cacheController,
        blobStorageController,
        pdfSupported,
        multimodalFunctionResponseSupported,
      });
      if (message.role !== "tool") return [{ role: "user", parts }];
      return [
        {
          role: "user",
          parts: [
            buildFunctionResponse({
              name: message.name,
              parts,
              multimodalFunctionResponseSupported,
            }),
          ],
        },
      ];
    }),
  );
  return joinNeighbouringFunctionResponses(contents.flat());
}
