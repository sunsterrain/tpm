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
        if ("assistant" === message.role) {
          let options = {
              role: "model",
              parts: [],
            },
            isMissing =
              !!Array.isArray(message.content) &&
              message.content.some((item) => "tm_image_file" === item.type),
            items2 = Array.isArray(message.content)
              ? await Promise.all(
                  message.content.map(async (item) => {
                    if (item.image_url?.url) {
                      let { mimeType, data } = Base64DataUrlParser(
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
                      let { base64 } = await parseAttachmentWithCache(item, {
                          cacheController,
                          blobStorageController,
                        }),
                        { data, mimeType } = Base64DataUrlParser(base64),
                        metaBlobText = await resolveMetaBlobText(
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
                      let value = (({ block }) =>
                        block
                          ? block.type === PROVIDER_TOOL_CALL_TYPE &&
                            block.name ===
                              PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION
                            ? block.originalCall
                            : block.type === PROVIDER_TOOL_CALL_RESULT_TYPE &&
                                block.name ===
                                  PROVIDER_TOOL_IDS.GEMINI_CODE_EXECUTION
                              ? block.originalResult
                              : null
                          : null)({
                        block: item,
                      });
                      if (!value) return null;
                      let metaBlobText = await resolveMetaBlobText(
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
                          ...value,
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
                    let metaBlobText2 = await resolveMetaBlobText(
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
                        ...(metaBlobText2
                          ? {
                              thoughtSignature: metaBlobText2,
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
                : [],
            items3 = await Promise.all(
              (message.otherGeminiOutputs || []).map(async (item) => {
                let { id: id, ...record } = item,
                  metaBlobText = await resolveMetaBlobText(
                    record.thoughtSignature,
                    message.metaBlobs,
                    {
                      cacheController,
                      blobStorageController,
                    },
                  );
                return {
                  id: id,
                  type: record.toolCall
                    ? "toolCall"
                    : record.toolResponse
                      ? "toolResponse"
                      : Object.keys(record).find(
                          (item2) => "thoughtSignature" !== item2,
                        ) || "unknown",
                  part: {
                    ...record,
                    ...(metaBlobText
                      ? {
                          thoughtSignature: metaBlobText,
                        }
                      : {}),
                  },
                };
              }),
            ),
            tool_calls = message.tool_calls || [],
            items4 = tool_calls?.length
              ? await Promise.all(
                  tool_calls.map(async (tool_call) => {
                    let metaBlobText = await resolveMetaBlobText(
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
              : [],
            mapped = (({ items, geminiOutputOrder }) => {
              if (
                !Array.isArray(geminiOutputOrder) ||
                !geminiOutputOrder.length
              )
                return items;
              let map = new Map();
              geminiOutputOrder.forEach((item, index2) => {
                let text =
                  item?.id && item?.type ? `${item.type}:${item.id}` : null;
                text && !map.has(text) && map.set(text, index2);
                item?.id && !map.has(item.id) && map.set(item.id, index2);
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
                ...items2.filter(Boolean),
                ...items3.filter(Boolean),
                ...items4.filter(Boolean),
              ],
              geminiOutputOrder: message.geminiOutputOrder,
            }).map((item) => item.part),
            matches = "length" === message.finish,
            _ = 0 === mapped.length;
          options.parts.push(
            ...(matches && _
              ? await handleMessageCacheController({
                  message: message,
                  cacheController,
                  blobStorageController,
                })
              : mapped),
          );
          return [
            0 === index && {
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
        let items5 = [
          {
            text: message.content,
          },
        ];
        ["user", "tool"].includes(message.role) &&
          Array.isArray(message.content) &&
          (items5 = (
            await Promise.all(
              message.content.map(async (item) => {
                if ("image_url" === item.type && item.image_url?.url) {
                  let url = item.image_url.url;
                  url?.startsWith("data:image") ||
                    (url = await fetchResourceBlob(item.image_url?.url));
                  let { mimeType, data } = Base64DataUrlParser(url);
                  return {
                    inlineData: {
                      mimeType,
                      data,
                    },
                  };
                }
                if (
                  ["tm_image_file", "tm_text_file", "tm_blob_file"].includes(
                    item.type,
                  )
                ) {
                  let matches =
                      pdfSupported &&
                      ("user" === message.role ||
                        multimodalFunctionResponseSupported) &&
                      item.metadata?.fileFormat === "pdf" &&
                      item.metadata?.size <= 0x5000000,
                    { text, base64 } = await parseAttachmentWithCache(item, {
                      rawPDF: matches,
                      cacheController,
                      blobStorageController,
                    });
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
                  let { data, mimeType } = Base64DataUrlParser(base64);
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
                        text: formatAttachmentDescription(item),
                      };
                }
                return {
                  text: item.text,
                };
              }),
            )
          ).filter(
            (item) => "string" != typeof item.text || "" !== item.text.trim(),
          ));
        if ("tool" === message.role) {
          let items = multimodalFunctionResponseSupported
            ? items5.filter((item) => item.inlineData || item.inline_data)
            : [];
          return {
            role: "user",
            parts: [
              {
                functionResponse: {
                  name: message.name,
                  response: {
                    name: message.name,
                    content: items5.filter((item) => !items.includes(item)),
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
          parts: items5,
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
