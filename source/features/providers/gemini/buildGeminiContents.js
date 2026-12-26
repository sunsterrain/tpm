import { buildGeminiModelParts } from "./buildGeminiModelParts.js";
import { buildGeminiUserParts } from "./buildGeminiUserParts.js";

const CONVERSATION_START = { role: "user", parts: [{ text: "Conversation begins:" }] };

function buildFunctionResponse({ name, parts, multimodalFunctionResponseSupported }) {
  const mediaParts = multimodalFunctionResponseSupported
    ? parts.filter((part) => part.inlineData || part.inline_data)
    : [];
  const functionResponse = {
    name,
    response: {
      name,
      content: parts.filter((part) => !mediaParts.includes(part)),
    },
  };
  if (mediaParts.length) {
    functionResponse.parts = mediaParts.map((part) => ({
      inlineData: {
        mimeType: part.inlineData?.mimeType ?? part.inline_data.mime_type,
        data: part.inlineData?.data ?? part.inline_data.data,
      },
    }));
  }
  return { functionResponse };
}

/** Gemini wants the results of tools that ran together in one entry. */
function joinNeighbouringFunctionResponses(contents) {
  return contents
    .map((content, index) => {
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
}) {
  const contents = await Promise.all(
    messages.map(async (message, index) => {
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
