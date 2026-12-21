import {
  _,
  chatContentTypesByRole,
  chatContentPartFields,
  D,
  C,
  openAIChatParameterDefinitions,
  formatProviderError,
  openAIChatNetworkErrorMessage,
  mergeImagesIntoContent,
} from "../OpenAIChatCompletionsAdapter.jsx";
import { textToBase64 } from "../../attachments/AttachmentContentBuilders.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { ContextWindowTruncation } from "../../chat/ContextWindowTruncation.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import { getMessageText, tryParseJson } from "../../ChatUtilities.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.jsx";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/ContextWindowTruncation.jsx";
import {
  SYNCABLE_BLOCK_TYPES,
  ApplicationConstants,
} from "../../state/ApplicationConstants.jsx";
import * as Lodash from "lodash";
import { handleMessagesCacheController } from "./handleMessagesCacheController.jsx";
import { handleMessagesCacheController2 } from "./handleMessagesCacheController2.jsx";
import { handleBodyModelParameters } from "./handleBodyModelParameters.jsx";
export async function requestOpenAICompletion({
  endpoint,
  model,
  modelInfo,
  temperature,
  reasoningEffort,
  presencePenalty,
  frequencyPenalty,
  extraModelParamsEnabled,
  extraModelParamsJSON,
  topP,
  maxTokens,
  parameterDefinitions = [],
  contextLimit = 0,
  contextLengthOverride,
  signal,
  stream,
  messages,
  functions,
  providerTools,
  providerToolDefinitions = [],
  extras = {},
  headers = {},
  onStreamStarted = () => {},
  onStreamTextChunk = (o) => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
} = {}) {
  let eo,
    es,
    el = [
      "text",
      "image_url",
      "input_audio",
      "refusal",
      "audio",
      "file",
      ...SYNCABLE_BLOCK_TYPES,
    ],
    eu = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
      messages: messages
        .filter((o) => eu.includes(o.role))
        .map((o) =>
          o.tool_calls
            ? {
                ...o,
                tool_calls: o.tool_calls.map((o) =>
                  Lodash.default.omit(o, [
                    "index",
                    "pluginUUID",
                    "pluginFunctionID",
                    "thoughtSignature",
                    "output_item_id",
                    "call_id",
                    "annotations",
                  ]),
                ),
              }
            : o,
        )
        .map((o) => {
          if (Array.isArray(o.content)) {
            let s = o.content.filter((o) => el.includes(o.type));
            s.length !== o.content.length &&
              console.warn(
                `Some content in the message is not supported: ${o.content
                  .filter((o) => !el.includes(o.type))
                  .map((o) => o.type)
                  .join(", ")}`,
              );
            return {
              ...o,
              content: s,
            };
          }
          return o;
        })
        .map((o) => {
          if (Array.isArray(o.content) && 1 === o.content.length) {
            let s = o.content[0];
            if ("text" === s.type)
              return {
                ...o,
                content: s.text || "",
              };
          }
          return o;
        })
        .map((o) =>
          "system" === o.role && false === modelInfo.systemMessageSupported
            ? {
                ...o,
                role: "user",
              }
            : o,
        ),
      contextLimit,
      allowedContextLength: reserveContextHeadroom(
        contextLengthOverride || modelInfo?.contextLength,
      ),
      dependencies: {
        getEstimatedTokens: estimateTokenCountMemoized,
        getUncachedEstimatedTokens: estimateTokenCount,
        getTextContent: getMessageText,
      },
    });
  onContextSkipped?.(skipped);
  if (modelInfo?.streamOutputSupported === false && stream)
    return {
      error: `The model you are using (${modelInfo.title}) doesn't support streaming output. Please disable output streaming and try again.`,
    };
  let ep =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    let l = "https://openrouter.ai/api/v1/chat/completions" === endpoint,
      u = [
        ...(l ? ["reasoning_details"] : []),
        ...("https://api.moonshot.ai/v1/chat/completions" === endpoint ||
        "https://api.deepseek.com/chat/completions" === endpoint ||
        "https://api.deepseek.com/v1/chat/completions" === endpoint
          ? ["reasoning_content"]
          : []),
      ],
      c = {
        ...(l || "https://ai-gateway.vercel.sh/v1/chat/completions" === endpoint
          ? {
              assistant: ["image_url"],
            }
          : {}),
      };
    es = await handleMessagesCacheController({
      messages: contextMessages,
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      externalPDFURLSupported: modelInfo?.externalPDFURLSupported,
      externalImageURLSupported: modelInfo?.externalImageURLSupported,
    });
    l &&
      (es = await handleMessagesCacheController2({
        messages: es,
        cacheController,
        blobStorageController,
      }));
    es = ((
      o = [],
      {
        extraSupportedMessageProperties = [],
        extraSupportedContentTypesByRole = {},
      } = {},
    ) =>
      o.map((o) => {
        var c;
        let d = [...(_[o.role] || []), ...extraSupportedMessageProperties],
          p = Lodash.default.pickBy(
            Lodash.default.pick(o, d),
            (o) => null != o,
          );
        "content" in p &&
          (p.content = (({
            content,
            role,
            extraSupportedContentTypesByRole: u,
          }) => {
            if (!Array.isArray(content)) return content;
            let c = [
              ...(chatContentTypesByRole[role] || []),
              ...(u[role] || []),
            ];
            return content
              .filter((o) => c.includes(o?.type))
              .map((o) =>
                (({ contentPart, fieldsByType }) => {
                  let u = fieldsByType[contentPart?.type];
                  if (!u) return null;
                  let c = Lodash.default.pickBy(
                    Lodash.default.pick(contentPart, u),
                    (o) => null != o,
                  );
                  "image_url" === contentPart.type &&
                    (c.image_url = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.image_url, [
                        "url",
                        "detail",
                      ]),
                      (o) => null != o,
                    ));
                  "file" === contentPart.type &&
                    (c.file = Lodash.default.pickBy(
                      Lodash.default.pick(contentPart.file, [
                        "file_data",
                        "file_id",
                        "filename",
                      ]),
                      (o) => null != o,
                    ));
                  return c;
                })({
                  contentPart: o,
                  fieldsByType: chatContentPartFields,
                }),
              )
              .filter(Boolean);
          })({
            content: p.content,
            role: p.role,
            extraSupportedContentTypesByRole,
          }));
        p.tool_calls &&
          (p.tool_calls = Array.isArray((c = p.tool_calls))
            ? c.map((o) =>
                Lodash.default.pickBy(
                  {
                    id: o.id,
                    type: o.type,
                    function: o.function
                      ? Lodash.default.pickBy(
                          Lodash.default.pick(o.function, [
                            "name",
                            "arguments",
                          ]),
                          (o) => null != o,
                        )
                      : void 0,
                  },
                  (o) => null != o,
                ),
              )
            : c);
        p.function_call &&
          (p.function_call = Lodash.default.pickBy(
            Lodash.default.pick(p.function_call, ["name", "arguments"]),
            (o) => null != o,
          ));
        return p;
      }))(es, {
      extraSupportedMessageProperties: u,
      extraSupportedContentTypesByRole: c,
    });
  } catch (error) {
    console.error(error);
    return {
      error: error.message,
    };
  }
  try {
    let s = {
        "Content-Type": "application/json",
        ...headers,
      },
      l = {
        model,
        stream,
        ...(modelInfo.hasStreamUsageReport &&
        stream &&
        "https://api.openai.com/v1/chat/completions" === endpoint
          ? {
              stream_options: {
                include_usage: true,
              },
            }
          : {}),
        messages: es,
        ...(functions?.length || providerTools?.length
          ? {
              tools: [
                ...D({
                  providerTools,
                  providerToolDefinitions,
                  apiType: "openai",
                }),
                ...(functions || []).map((o) => {
                  let { annotations, ...l } = o;
                  return {
                    type: "function",
                    function: l,
                  };
                }),
              ],
              tool_choice: "auto",
            }
          : {}),
      };
    handleBodyModelParameters({
      body: l,
      modelParameters: {
        temperature,
        presencePenalty,
        frequencyPenalty,
        topP,
        maxTokens: parseInt(maxTokens),
        reasoningEffort,
      },
      parameterDefinitions: C(
        openAIChatParameterDefinitions,
        parameterDefinitions,
      ),
    });
    l = {
      ...l,
      ...ep,
      ...extras,
    };
    onRequestPrepared &&
      onRequestPrepared({
        endpoint,
        headers: s,
        body: l,
      });
    try {
      eo = await fetchUrl(endpoint, {
        method: "POST",
        signal,
        headers: s,
        body: JSON.stringify(l),
      });
    } catch (error) {
      if (error instanceof TypeError)
        return {
          code: "client_fetch_error",
          error:
            "Could not connect to the API. Please check your network connection and try again (code: 1).",
        };
      throw error;
    }
  } catch (error) {
    if ("AbortError" === error.name) return void onAborted();
    throw error;
  }
  if (500 === eo.status)
    return {
      status: eo.status,
      error:
        "Could not connect to OpenAI API. Please try again later. This could be because OpenAI's server is experiencing high demand and rejected your request. Go to https://status.openai.com/ to check their status.",
    };
  if (eo.status >= 400) {
    let o;
    try {
      o = await eo.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from OpenAI API", error);
      console.error("Original error message:", await eo.clone().text());
      return {
        status: eo.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if ("access_denied" === o.error)
      return {
        status: eo.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (o.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: eo.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (o.error?.code === "setapp_insufficient_credits") {
      let paymentUrl = o.error.paymentUrl;
      return {
        status: eo.status,
        error: paymentUrl
          ? `You've run out of Setapp AI credits. Add more credits here: ${paymentUrl}`
          : "You've run out of Setapp AI credits. Please add more credits in your Setapp account and try again.",
      };
    }
    if (o.error?.type === "insufficient_quota")
      return {
        status: eo.status,
        error:
          "Your OpenAI API key has run out of quota. Please go to your OpenAI Dashboard to fix this: https://platform.openai.com/account/billing/overview",
      };
    if (429 === eo.status) {
      if (o.userMessage)
        return {
          status: eo.status,
          error: o.userMessage,
        };
      let s = modelInfo?.source || model;
      return {
        status: eo.status,
        error:
          `${s} has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from ${s}: ` +
          formatProviderError(o.error),
      };
    }
    if (o.error && "invalid_api_key" === o.error.code) {
      let o = headers?.Authorization || headers?.authorization;
      return o && o.includes("encrypted-")
        ? {
            status: eo.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: eo.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    if (o.error && "context_length_exceeded" === o.error.code)
      return {
        status: eo.status,
        code: "context_length_exceeded",
        error: o.error?.message,
      };
    if (
      modelInfo?.providerID === "xiaomi" &&
      /webSearchEnabled is false/i.test(o.error?.param || "")
    )
      return {
        status: eo.status,
        error:
          "To use Web browser with Xiaomi models, enable the “Web Search” plugin here: https://platform.xiaomimimo.com/console/plugin, then try again. It may take a few minutes to apply. Otherwise, turn off web search for this chat.",
      };
    if (o.error && o.error.message) {
      let s = formatProviderError(o.error);
      s.match(/The model: `(.*)` does not exist/) &&
        (s += `. You are using ${model} model. Please change the model in the setting and try again. Note that even if you have ChatGPT Plus, you still need to request access to the GPT-4 API in order to use it with your API Key. This is OpenAI's restriction and we can't do anything about it. You can join the waitlist here https://openai.com/waitlist/gpt-4-api.`);
      onModelUnavailable();
      let l = modelInfo?.source || model;
      return {
        status: eo.status,
        error:
          `Sorry, ${l} has rejected your request. Here is the error message from ${l}: ` +
          s,
      };
    }
    return o.userMessage
      ? {
          status: eo.status,
          error: o.userMessage,
        }
      : "tm_not_authorized" === o.code
        ? {
            status: eo.status,
            error:
              "Your session has expired. Please reload the app and try again.",
          }
        : {
            status: eo.status,
            error:
              openAIChatNetworkErrorMessage +
              " Technical details: " +
              JSON.stringify(o),
            serverError: o,
          };
  }
  if (!eo.ok)
    return {
      status: eo.status,
      error: openAIChatNetworkErrorMessage + " Technical details: Not OK.",
    };
  let em = eo.headers.get("x-remaining-free-messages");
  em && onFreeMessagesCountChanged(Number(em));
  let eh = null,
    message = null,
    ef = null,
    citations = null,
    e_ = false;
  if (stream) {
    if ("u" < typeof TextDecoderStream)
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    let o = eo.body.pipeThrough(new TextDecoderStream()).getReader(),
      s = {
        content: "",
      };
    onStreamStarted();
    try {
      let l = "",
        u = false;
      for (;;) {
        let { value, done } = await o.read();
        if (done || u) break;
        for (let o of value) {
          l += o;
          ":" === o && "data:" === l && (l = "");
          if ("\n" === o) {
            if ("[DONE]" === l.trim()) {
              u = true;
              l = "";
              break;
            }
            let o = ContextWindowTruncation(
              s,
              l,
              (o) => {
                onStreamTextChunk(
                  mergeImagesIntoContent({
                    ...o,
                  }),
                );
              },
              onStreamError,
            );
            eh = eh || o;
            l = "";
          }
        }
      }
    } catch (error) {
      if ("AbortError" === error.name) {
        o.releaseLock();
        e_ = true;
      } else onStreamError(error);
    }
    message = mergeImagesIntoContent({
      ...s,
      ...(e_
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    });
    if (s.usage) ef = s.usage;
    else {
      let o = estimateTokenCountMemoized(s.content),
        u = estimateTokenCountMemoized(
          contextMessages.map((o) => getMessageText(o.content)).join("\n"),
        );
      ef = {
        completion_tokens: o,
        prompt_tokens: u,
        total_tokens: o + u,
      };
    }
    s.citations && (citations = s.citations);
  } else {
    let o = await eo.json();
    message = mergeImagesIntoContent(o.choices?.[0]?.message);
    ef = o.usage;
    eh = o.choices?.[0]?.finish_reason;
    citations = o.citations || message?.annotations;
  }
  if (
    message &&
    "string" == typeof message.reasoning &&
    !message.reasoning_content
  ) {
    message.reasoning_content = message.reasoning;
    delete message.reasoning;
  }
  message?.tool_calls &&
    0 === message.tool_calls.length &&
    message.content &&
    delete message.tool_calls;
  message?.annotations && delete message.annotations;
  let eb = ef?.prompt_tokens_details?.cached_tokens;
  if (eb) {
    ef.cache_read_input_tokens = eb;
    ef.prompt_tokens = ef.prompt_tokens - eb;
  }
  ({ message, citations } = (function ({ message: o, citations: s }) {
    if (!o?.executed_tools)
      return {
        message: o,
        citations: s,
      };
    let l = {
        ...o,
      },
      u = l.executed_tools
        .flatMap((o) => o?.search_results?.results || [])
        .filter((o) => o?.url)
        .map((o) => ({
          title: o.title || o.url,
          url: o.url,
        }));
    delete l.executed_tools;
    return {
      message: l,
      citations: Array.isArray(s) && s.length ? s : u,
    };
  })({
    message,
    citations,
  }));
  "object" == typeof citations?.[0] &&
    (citations = citations
      .map((o) =>
        o.url_citation?.url
          ? {
              title: o.url_citation.title,
              url: o.url_citation.url,
            }
          : o.url
            ? {
                title: o.title || o.url,
                url: o.url,
              }
            : null,
      )
      .filter(Boolean));
  "string" == typeof citations?.[0] &&
    (citations = citations.map((o) => ({
      title: o,
      url: o,
    })));
  let ew = [],
    eS = JSON.stringify(message?.reasoning_details);
  if (message?.reasoning_details && eS.length > ApplicationConstants) {
    let o = uuidv4();
    ew.push({
      id: o,
      type: "tm_blob_file",
      text: "[Openrouter reasoning details]",
      metadata: {
        name: `reasoning_details_${message?.id || uuidv4()}.txt`,
        base64: textToBase64(eS),
        fileFormat: "text",
        size: eS.length,
      },
    });
    message.reasoning_details = {
      metaBlobID: o,
    };
  }
  return {
    response: {
      ...message,
      usage: ef,
      finish: eh || "stop",
      citations,
      metaBlobs: ew,
    },
  };
}
