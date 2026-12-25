import {
  resolveMetaBlobText,
  handleMessageCacheController,
  documentMimeTypes,
  mediaMimePrefixes,
} from "../ClaudeRequestAdapter.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
import { fetchResourceBlob } from "../../attachments/PresignedResourceFetch.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
  PROVIDER_TOOL_IDS,
} from "../ProviderToolConstants.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { Base64DataUrlParser } from "../../attachments/Base64DataUrlParser.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  multimodalFunctionResponseSupported,
}) =>
  (
    await Promise.all(
      messages.map(async (message, index) => {
        if (message.role === "assistant") {
          const options = {
            role: "model",
            parts: [],
          };
          const isMissing =
            !!Array.isArray(message.content) &&
            message.content.some((item) => item.type === "tm_image_file");
          const contentParts = Array.isArray(message.content)
            ? await Promise.all(
                message.content.map(async (item) => {
                  if (item.image_url?.url) {
                    const { mimeType, data } = Base64DataUrlParser(
                      item.image_url.url,
                    );
                    return {
                      type: "inlineData",
                      part: {
                        inlineData: {
                          mimeType,
                          data,
                        },
                      },
                    };
                  }
                  if (["tm_image_file"].includes(item.type)) {
                    const { base64 } = await parseAttachmentWithCache(item, {
                      cacheController,
                      blobStorageController,
                    });
                    const { data, mimeType } = Base64DataUrlParser(base64);
                    const metaBlobText = await resolveMetaBlobText(
                      item.metadata?.thoughtSignature,
                      message.metaBlobs,
                      {
                        cacheController,
                        blobStorageController,
                      },
                    );
                    return {
                      id: item.id,
                      type: "inlineData",
                      part: {
                        inlineData: {
                          mimeType,
                          data,
                        },
                        ...(metaBlobText
                          ? {
                              thoughtSignature: metaBlobText,
                            }
                          : {}),
                      },
                    };
                  }
                  if (
                    item.type === PROVIDER_TOOL_CALL_TYPE ||
                    item.type === PROVIDER_TOOL_CALL_RESULT_TYPE
                  ) {
                    const cachedPart = (({ block }) =>
                      block
                        ? block.type === PROVIDER_TOOL_CALL_TYPE &&
                          block.name === PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION
                          ? block.originalCall
                          : block.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
                              block.name ===
                                PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION
                            ? block.originalResult
                            : null
                        : null)({
                      block: item,
                    });
                    if (!cachedPart) return null;
                    const metaBlobText = await resolveMetaBlobText(
                      item.thoughtSignature,
                      message.metaBlobs,
                      {
                        cacheController,
                        blobStorageController,
                      },
                    );
                    return {
                      id: item.id || item.callID,
                      type:
                        item.type === PROVIDER_TOOL_CALL_TYPE
                          ? "executableCode"
                          : "codeExecutionResult",
                      part: {
                        ...cachedPart,
                        ...(metaBlobText
                          ? {
                              thoughtSignature: metaBlobText,
                            }
                          : {}),
                      },
                    };
                  }
                  if (!item.text || (isMissing && !item.thoughtSignature))
                    return null;
                  const metaBlobText = await resolveMetaBlobText(
                    item.thoughtSignature,
                    message.metaBlobs,
                    {
                      cacheController,
                      blobStorageController,
                    },
                  );
                  return {
                    id: item.id,
                    type: "text",
                    part: {
                      text: item.text,
                      ...(metaBlobText
                        ? {
                            thoughtSignature: metaBlobText,
                          }
                        : {}),
                    },
                  };
                }),
              )
            : message.content
              ? [
                  {
                    part: {
                      text: message.content,
                    },
                  },
                ]
              : [];
          const otherOutputParts = await Promise.all(
            (message.otherGeminiOutputs || []).map(
              async (otherGeminiOutput) => {
                const { id, ...part } = otherGeminiOutput;
                const metaBlobText = await resolveMetaBlobText(
                  part.thoughtSignature,
                  message.metaBlobs,
                  {
                    cacheController,
                    blobStorageController,
                  },
                );
                return {
                  id,
                  type: part.toolCall
                    ? "toolCall"
                    : part.toolResponse
                      ? "toolResponse"
                      : Object.keys(part).find(
                          (partKey) => partKey !== "thoughtSignature",
                        ) || "unknown",
                  part: {
                    ...part,
                    ...(metaBlobText
                      ? {
                          thoughtSignature: metaBlobText,
                        }
                      : {}),
                  },
                };
              },
            ),
          );
          const tool_calls = message.tool_calls || [];
          const toolCallParts = tool_calls?.length
            ? await Promise.all(
                tool_calls.map(async (tool_call) => {
                  const metaBlobText = await resolveMetaBlobText(
                    tool_call.thoughtSignature,
                    message.metaBlobs,
                    {
                      cacheController,
                      blobStorageController,
                    },
                  );
                  return {
                    id: tool_call.id,
                    type: "functionCall",
                    part: {
                      functionCall: {
                        name: tool_call.function.name,
                        args: JSON.parse(tool_call.function.arguments),
                      },
                      ...(metaBlobText
                        ? {
                            thoughtSignature: metaBlobText,
                          }
                        : {}),
                    },
                  };
                }),
              )
            : [];
          const mapped = (({ items, geminiOutputOrder }) => {
            if (!Array.isArray(geminiOutputOrder) || !geminiOutputOrder.length)
              return items;
            const map = new Map();
            geminiOutputOrder.forEach((item, index) => {
              const text =
                item?.id && item?.type ? `${item.type}:${item.id}` : null;
              if (text && !map.has(text)) {
                map.set(text, index);
              }
              if (item?.id && !map.has(item.id)) {
                map.set(item.id, index);
              }
            });
            return [...items].sort(
              (left, right) =>
                (map.get(`${left.type}:${left.id}`) ??
                  map.get(left.id) ??
                  1 / 0) -
                (map.get(`${right.type}:${right.id}`) ??
                  map.get(right.id) ??
                  1 / 0),
            );
          })({
            items: [
              ...contentParts.filter(Boolean),
              ...otherOutputParts.filter(Boolean),
              ...toolCallParts.filter(Boolean),
            ],
            geminiOutputOrder: message.geminiOutputOrder,
          }).map((item) => item.part);
          const matches = message.finish === "length";
          const _ = mapped.length === 0;
          options.parts.push(
            ...(matches && _
              ? await handleMessageCacheController({
                  message,
                  cacheController,
                  blobStorageController,
                })
              : mapped),
          );
          return [
            index === 0 && {
              role: "user",
              parts: [
                {
                  text: "Conversation begins:",
                },
              ],
            },
            options,
          ].filter(Boolean);
        }
        let parts = [
          {
            text: message.content,
          },
        ];
        if (
          ["user", "tool"].includes(message.role) &&
          Array.isArray(message.content)
        ) {
          parts = (
            await Promise.all(
              message.content.map(async (attachment) => {
                if (
                  attachment.type === "image_url" &&
                  attachment.image_url?.url
                ) {
                  let url = attachment.image_url.url;
                  if (!url?.startsWith("data:image")) {
                    url = await fetchResourceBlob(attachment.image_url?.url);
                  }
                  const { mimeType, data } = Base64DataUrlParser(url);
                  return {
                    inlineData: {
                      mimeType,
                      data,
                    },
                  };
                }
                if (
                  ["tm_image_file", "tm_text_file", "tm_blob_file"].includes(
                    attachment.type,
                  )
                ) {
                  const matches =
                    pdfSupported &&
                    (message.role === "user" ||
                      multimodalFunctionResponseSupported) &&
                    attachment.metadata?.fileFormat === "pdf" &&
                    attachment.metadata?.size <= 0x5000000;
                  const { text, base64 } = await parseAttachmentWithCache(
                    attachment,
                    {
                      rawPDF: matches,
                      cacheController,
                      blobStorageController,
                    },
                  );
                  if (matches && base64)
                    return {
                      inline_data: {
                        mime_type: "application/pdf",
                        data: base64.replace(
                          /^data:application\/pdf;base64,/,
                          "",
                        ),
                      },
                    };
                  if (text)
                    return {
                      text,
                    };
                  const { data, mimeType } = Base64DataUrlParser(base64);
                  return documentMimeTypes.has(mimeType) ||
                    mediaMimePrefixes.some((mediaMimePrefixe) =>
                      mimeType.startsWith(mediaMimePrefixe),
                    )
                    ? {
                        inlineData: {
                          mimeType,
                          data,
                        },
                      }
                    : {
                        text: formatAttachmentDescription(attachment),
                      };
                }
                return {
                  text: attachment.text,
                };
              }),
            )
          ).filter(
            (item) => typeof item.text != "string" || item.text.trim() !== "",
          );
        }
        if (message.role === "tool") {
          const items = multimodalFunctionResponseSupported
            ? parts.filter((part) => part.inlineData || part.inline_data)
            : [];
          return {
            role: "user",
            parts: [
              {
                functionResponse: {
                  name: message.name,
                  response: {
                    name: message.name,
                    content: parts.filter((part) => !items.includes(part)),
                  },
                  ...(items.length
                    ? {
                        parts: items.map((item) => ({
                          inlineData: {
                            mimeType:
                              item.inlineData?.mimeType ??
                              item.inline_data.mime_type,
                            data:
                              item.inlineData?.data ?? item.inline_data.data,
                          },
                        })),
                      }
                    : {}),
                },
              },
            ],
          };
        }
        return {
          role: "user",
          parts,
        };
      }),
    )
  )
    .flat()
    .map((item, index, list) =>
      item.parts[0]?.functionResponse &&
      list[index + 1]?.parts[0]?.functionResponse
        ? (list[index + 1].parts.push(...item.parts), null)
        : item,
    )
    .filter(Boolean);
