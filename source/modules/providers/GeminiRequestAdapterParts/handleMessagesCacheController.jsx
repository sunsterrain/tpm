import {
  responsesItemAllowedFields,
  responsesMessageAllowedFields,
  filterResponsesContentParts,
  responsesContentTypesByRole,
  getResponsesOutputItemId,
} from "../GeminiRequestAdapter.jsx";
import {
  PROVIDER_TOOL_CALL_TYPE,
  PROVIDER_TOOL_IDS,
  PROVIDER_TOOL_CALL_RESULT_TYPE,
} from "../ProviderToolConstants.jsx";
import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
import { joinTextParts } from "../../chat/ContextWindowTruncation.jsx";
import { formatAttachmentDescription } from "../../attachments/AttachmentPromptFormatter.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import { omitAnimatedGifImage } from "../OpenAIChatCompletionsAdapter.jsx";
import { summarizeAttachmentSizes } from "../../ChatUtilities.jsx";
import { metrics } from "@sentry/browser";
import * as Lodash from "lodash";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  reasoningSupported,
  pdfSupported,
  pdfDetail,
  externalImageURLSupported = true,
}) => {
  let { totalSizeInMB } = summarizeAttachmentSizes(messages),
    matches = pdfSupported && totalSizeInMB <= 50;
  return ((items = []) =>
    items
      .map((item) => {
        let responsesItemAllowedField =
            responsesItemAllowedFields[item.type] ||
            (item.role && (!item.type || item.type === "message")
              ? responsesMessageAllowedFields
              : []),
          value = Lodash.default.pickBy(
            Lodash.default.pick(item, responsesItemAllowedField),
            (value2) => value2 != null,
          );
        "content" in value &&
          (value.content = filterResponsesContentParts({
            content: value.content,
            role: value.role,
          }));
        return value;
      })
      .filter((item) => Object.keys(item).length > 0))(
    (
      await Promise.all(
        messages.map(async (message) => {
          if (
            ["user", "tool"].includes(message.role) &&
            Array.isArray(message.content)
          ) {
            let filtered = (
              await Promise.all(
                message.content.map(async (item) => {
                  let omitAnimatedGifImageResult = omitAnimatedGifImage(item);
                  if (omitAnimatedGifImageResult)
                    return omitAnimatedGifImageResult;
                  if (item.type === "tm_image_file") {
                    let url;
                    if (item.metadata?.localBlobID) {
                      if (!blobStorageController)
                        throw Error(
                          "Blob file found but blobStorageController is not provided",
                        );
                      if (
                        !(url = await blobStorageController.getBlobBase64(
                          item.metadata.localBlobID,
                          {
                            metadata: item.metadata,
                          },
                        ))
                      )
                        throw Error(
                          `Unable to access the attachment "${item.metadata.name || ""}". Please try again or check your attachments.`,
                        );
                    } else if (!externalImageURLSupported && item.sync?.url) {
                      let { base64 } = await parseAttachmentWithCache(item, {
                        cacheController,
                        blobStorageController,
                      });
                      url = base64;
                    } else url = item.sync?.url || item.metadata.base64;
                    return {
                      type: "image_url",
                      image_url: {
                        url: url,
                        detail: "high",
                      },
                    };
                  }
                  if (["tm_text_file", "tm_blob_file"].includes(item.type)) {
                    let matches2 =
                      matches &&
                      item.metadata?.fileFormat === "pdf" &&
                      item.metadata?.size < 0x3200000;
                    if (matches2 && item.sync?.url)
                      return {
                        type: "file",
                        file: {
                          file_url: item.sync.url,
                          detail: pdfDetail,
                        },
                      };
                    let { text, base64 } = await parseAttachmentWithCache(
                      item,
                      {
                        rawPDF: matches2,
                        cacheController,
                        blobStorageController,
                      },
                    );
                    return matches2
                      ? {
                          type: "file",
                          file: {
                            filename: item.metadata?.name || "file.pdf",
                            file_data: base64,
                            detail: pdfDetail,
                          },
                        }
                      : text
                        ? {
                            type: "text",
                            text,
                          }
                        : {
                            type: "text",
                            text: formatAttachmentDescription(item),
                          };
                  }
                  return item;
                }),
              )
            )
              .filter(Boolean)
              .filter(
                (item) =>
                  typeof item.text != "string" || item.text.trim() !== "",
              );
            return {
              ...message,
              content: joinTextParts(filtered),
            };
          }
          return message;
        }),
      )
    )
      .map((item) =>
        Array.isArray(item.content)
          ? {
              ...item,
              content: item.content.map((item2) => {
                if (item2.type === "text") {
                  let { textAnnotations, ...value } = item2;
                  return {
                    ...value,
                    type:
                      item.role === "assistant" ? "output_text" : "input_text",
                  };
                }
                if (item2.type === "file")
                  return {
                    ...item2.file,
                    type: "input_file",
                  };
                if (item2.type === "refusal") {
                  let { text, ...value } = item2;
                  return {
                    ...value,
                    refusal: text,
                  };
                }
                return item2.type === "image_url"
                  ? {
                      type: "input_image",
                      image_url: item2.image_url?.url,
                      detail: item2.image_url?.detail || "auto",
                    }
                  : item2;
              }),
            }
          : item,
      )
      .map((item) =>
        Array.isArray(item.content) && item.role === "assistant"
          ? {
              ...item,
              content: item.content.filter(
                (item2) =>
                  !SYNCABLE_BLOCK_TYPES.includes(item2.type) ||
                  item2.type === PROVIDER_TOOL_CALL_TYPE,
              ),
            }
          : item,
      )
      .flatMap((item) =>
        (({ message, reasoningSupported: reasoningSupported2 }) => {
          if (message.role === "tool") {
            var text;
            return [
              {
                type: "function_call_output",
                call_id: message.tool_call_id,
                output:
                  Array.isArray((text = message.content)) && text.length
                    ? text.map((item2) =>
                        responsesContentTypesByRole.tool.includes(item2?.type)
                          ? filterResponsesContentParts({
                              content: [item2],
                              role: "tool",
                            })[0]
                          : {
                              type: "input_text",
                              text: JSON.stringify(item2),
                            },
                      )
                    : typeof text == "string"
                      ? text
                      : JSON.stringify(text),
              },
            ];
          }
          if (message.role !== "assistant") return [message];
          let {
              tool_calls,
              reasoning_summary,
              otherOutputs,
              outputOrder,
              ...value
            } = message,
            items2 =
              reasoningSupported2 && Array.isArray(reasoning_summary)
                ? reasoning_summary
                : [],
            items3 = Array.isArray(tool_calls)
              ? tool_calls.map((tool_call) => ({
                  id: tool_call.output_item_id,
                  arguments: tool_call.function.arguments,
                  call_id: tool_call.call_id || tool_call.id,
                  name: tool_call.function.name,
                  type: "function_call",
                }))
              : [],
            items4 =
              value.content &&
              (!Array.isArray(value.content) || value.content.length > 0)
                ? ((value2) => {
                    if (
                      !Array.isArray(value2.content) ||
                      !value2.content.some(
                        (item2) => item2.type === PROVIDER_TOOL_CALL_TYPE,
                      )
                    )
                      return [value2];
                    let items = [],
                      items5 = [];
                    for (let item2 of value2.content)
                      if (item2.type === PROVIDER_TOOL_CALL_TYPE) {
                        if (
                          item2.name !== PROVIDER_TOOL_IDS.OPENAI_CODE_EXECUTION
                        )
                          continue;
                        if (items5.length > 0) {
                          items.push({
                            ...value2,
                            content: items5,
                          });
                          items5 = [];
                        }
                        items.push(item2.originalCall);
                      } else
                        item2.type !== PROVIDER_TOOL_CALL_RESULT_TYPE &&
                          items5.push(item2);
                    items5.length > 0 &&
                      items.push({
                        ...value2,
                        content: items5,
                      });
                    return items.length > 0 ? items : [value2];
                  })(value)
                : [];
          return (({ items, outputOrder: outputOrder2 }) => {
            if (!Array.isArray(outputOrder2) || outputOrder2.length === 0)
              return items;
            let map = new Map();
            outputOrder2.forEach((item2, index) => {
              let responsesOutputItemId = getResponsesOutputItemId(item2);
              responsesOutputItemId &&
                !map.has(responsesOutputItemId) &&
                map.set(responsesOutputItemId, index);
            });
            return [...items].sort(
              (left, right) =>
                (map.get(left.id) ?? 1 / 0) - (map.get(right.id) ?? 1 / 0),
            );
          })({
            items: [
              ...items2,
              ...(Array.isArray(otherOutputs) ? otherOutputs : []),
              ...items4,
              ...items3,
            ].map((item2) => ({
              ...item2,
              id: getResponsesOutputItemId(item2),
            })),
            outputOrder,
          });
        })({
          message: item,
          reasoningSupported,
        }),
      )
      .map((item, index, list) =>
        item.type === "code_interpreter_call" ||
        (item.type === "reasoning" &&
          list[index + 1]?.type === "code_interpreter_call")
          ? item
          : Lodash.default.omit(item, "id"),
      )
      .filter(
        (item, index, list) =>
          item.type !== "reasoning" ||
          list[index + 1]?.role !== "user" ||
          (metrics.count("invalid_reasoning_message", 1), false),
      ),
  );
};
