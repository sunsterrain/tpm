import {
  claudeParameterDefinitions,
  claudeNetworkErrorMessage,
  v,
  A,
  transformAnthropicCodeExecution,
} from "../ClaudeRequestAdapter.jsx";
import { handleContentEndpoint } from "../ProviderToolMessageConversion.jsx";
import { ProviderToolMessageConversion } from "../ProviderToolMessageConversion.jsx";
import { fetchUrl } from "../../state/PublicNetworkAddressValidation.jsx";
import {
  handleBodyModelParameters,
  mergeByName,
} from "../OpenAIChatCompletionsAdapter.jsx";
import { resolveProviderTools } from "../OpenAIChatCompletionsAdapter.jsx";
import {
  ApplicationConstants__,
  CLAUDE_STREAMING_REQUIRED_MAX_TOKENS,
  REASONING_EFFORT_RATIOS,
  CLAUDE_MIN_THINKING_BUDGET,
} from "../../state/ApplicationConstants.jsx";
import { findProviderInfo } from "../../ProviderCatalog.jsx";
import { handleMessagesCacheController } from "../ProviderToolMessageConversion.jsx";
import {
  getMessageText,
  tryParseJson,
  processMessages,
} from "../../ChatUtilities.jsx";
import {
  estimateTokenCountMemoized,
  estimateTokenCount,
} from "../../attachments/TextRangeExtractor.jsx";
import {
  truncateMessagesToContext,
  reserveContextHeadroom,
} from "../../chat/ContextWindowTruncation.jsx";
import * as Lodash from "lodash";
export async function requestClaudeCompletion({
  endpoint,
  model,
  modelInfo,
  temperature,
  reasoningEffort,
  extraModelParamsEnabled,
  extraModelParamsJSON,
  topP,
  topK,
  maxTokens,
  parameterDefinitions = [],
  contextLimit = 0,
  contextLengthOverride,
  stop,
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
  onStreamFinished = () => {},
  onAPIStatusChanged = () => {},
  onModelUnavailable = () => {},
  onContextSkipped = () => {},
  onFreeMessagesCountChanged = () => {},
  onAborted = () => {},
  onStreamError = () => {},
  promptCachingEnabled,
  thinkingOptions,
  onRequestPrepared = () => {},
  cacheController,
  blobStorageController,
  customLLMDependencies = {},
} = {}) {
  var es;
  let el,
    eu,
    ec,
    ed = ["system", "user", "assistant", "function", "tool"],
    { contextMessages, skipped } = truncateMessagesToContext({
      messages: messages.filter((o) => ed.includes(o.role)),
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
  let eh =
      modelInfo.thinkingSupported &&
      reasoningEffort &&
      "none" !== reasoningEffort,
    eg = contextMessages
      .map((o) => {
        if ("tool" === o.role)
          return {
            role: "user",
            content: [
              {
                type: "tool_result",
                tool_use_id: o.tool_call_id,
                content: o.content,
                ...("error" === o.format
                  ? {
                      is_error: true,
                    }
                  : {}),
              },
            ],
          };
        if (o.tool_calls?.length) {
          let s = o.tool_calls.map((o) => ({
            type: "tool_use",
            id: o.id,
            name: o.function.name,
            input: tryParseJson(o.function.arguments),
          }));
          return {
            role: o.role,
            content: [
              ...(Array.isArray(o.content)
                ? o.content
                : [
                    {
                      type: "text",
                      text: o.content,
                    },
                  ]),
              ...s,
            ].filter((o) => "text" !== o.type || (o.text || "").trim()),
          };
        }
        return o;
      })
      .map((o) =>
        Array.isArray(o.content)
          ? {
              ...o,
              content: o.content
                .map((o) =>
                  "thinking" === o.type
                    ? eh && o.signature?.trim()
                      ? Lodash.default.pick(o, [
                          "type",
                          "signature",
                          "thinking",
                        ])
                      : null
                    : o,
                )
                .filter(Boolean),
            }
          : o,
      )
      .filter((o) => !Array.isArray(o.content) || 0 !== o.content.length),
    ef = (eg || []).find((o) => "system" === o.role) || {
      role: "system",
      content: "",
    };
  try {
    eu = await handleMessagesCacheController({
      messages: ((o) => {
        let s = o.find((o) => "system" !== o.role);
        if (!s) return o;
        let l = o.filter((o) => "system" === o.role);
        return "assistant" === s.role
          ? [
              ...l,
              {
                role: "user",
                content: "Hello",
              },
              ...o.filter((o) => "system" !== o.role),
            ]
          : o;
      })((eg || []).filter((o) => "system" !== o.role)).map((o) =>
        Lodash.default.pick(o, [
          "role",
          "content",
          "function_call",
          "tool_calls",
          "tool_call_id",
          "name",
        ]),
      ),
      cacheController,
      blobStorageController,
      pdfSupported: modelInfo?.pdfSupported,
      externalImageURLSupported:
        modelInfo?.apiType !== "bedrock-claude" &&
        modelInfo?.externalImageURLSupported,
    });
  } catch (error) {
    console.error("Error processing message content for Claude", error);
    return {
      error: error.message,
    };
  }
  let ey = functions?.length || providerTools?.length,
    e_ = (({ messages: o, providerTools: s }) => {
      if (!s?.includes("PROVIDER_CODE_EXECUTION") || !Array.isArray(o))
        return null;
      for (let s of [...o].reverse()) {
        if (s?.role !== "assistant") continue;
        let o = s?.container?.id,
          l = s?.container?.expires_at;
        if (!o || !l) continue;
        let u = Date.parse(l);
        if (Number.isNaN(u) || u <= Date.now()) break;
        return o;
      }
      return null;
    })({
      messages,
      providerTools,
    });
  ey ||
    (eu = eu
      .map((o) => {
        if (
          Array.isArray(o.content) &&
          o.content.some(
            (o) => "tool_use" === o.type || "tool_result" === o.type,
          )
        ) {
          let s = o.content.filter(
            (o) => "tool_use" !== o.type && "tool_result" !== o.type,
          );
          return s.length
            ? {
                ...o,
                content: s,
              }
            : null;
        }
        return o;
      })
      .filter(Boolean));
  let eb =
    (extraModelParamsEnabled && tryParseJson(extraModelParamsJSON)) || {};
  try {
    let s = (modelInfo.anthropicBetaHeaders || [])
        .concat(
          modelInfo.thinkingBindingControls
            ? ["thinking-binding-controls-2026-08-01"]
            : [],
        )
        .filter(Boolean)
        .join(","),
      u =
        parseInt(maxTokens) ||
        (({ model: o, modelInfo: s }) =>
          s?.maxOutputTokens || findProviderInfo(o) || ApplicationConstants__)({
          model,
          modelInfo,
        }),
      d =
        modelInfo?.streamOutputSupported !== false &&
        "u" > typeof TextDecoderStream,
      p = !stream && d && u > CLAUDE_STREAMING_REQUIRED_MAX_TOKENS;
    ec = stream || p;
    let g = {
        "Content-Type": "application/json",
        ...(s
          ? {
              "anthropic-beta": s,
            }
          : {}),
        ...headers,
      },
      f = {
        model,
        ...(e_
          ? {
              container: e_,
            }
          : {}),
        ...(ef?.content
          ? {
              system: ef.content,
            }
          : {}),
        stream: ec,
        messages: eu,
        ...(ey
          ? {
              tools: [
                ...resolveProviderTools({
                  providerTools,
                  providerToolDefinitions,
                  apiType: "claude",
                }),
                ...(functions || []).map((o) => ({
                  name: o.name,
                  description: o.description,
                  input_schema: o.parameters,
                })),
              ],
            }
          : {}),
      };
    try {
      handleBodyModelParameters({
        body: f,
        modelParameters: {
          temperature,
          topP,
          topK: parseInt(topK),
          maxTokens: u,
          reasoningEffort,
        },
        parameterDefinitions: mergeByName(
          claudeParameterDefinitions,
          parameterDefinitions,
        ),
        parameterTransformers: {
          claudeThinkingBudget: () => {
            if (!eh) return null;
            let o = eh
              ? Math.max(
                  parseInt(
                    (REASONING_EFFORT_RATIOS[reasoningEffort] ?? 0.5) * u,
                  ),
                  CLAUDE_MIN_THINKING_BUDGET,
                )
              : 0;
            if (o >= u) {
              let s = Error(
                "Enabling thinking requires increasing max tokens to at least " +
                  (o + 1e3),
              );
              s.code = "invalid_parameter";
              throw s;
            }
            return [
              {
                keyName: "thinking.type",
                value: "enabled",
              },
              {
                keyName: "thinking.display",
                value: thinkingOptions ? "summarized" : "omitted",
              },
              {
                keyName: "thinking.budget_tokens",
                value: o,
              },
            ];
          },
          claudeThinkingAdaptive: ({ parameterDefinition }) => {
            if (!eh) return null;
            let s = parameterDefinition?.options,
              l = reasoningEffort;
            Array.isArray(s) && !s.includes(reasoningEffort) && (l = null);
            let u = [
              {
                keyName: "thinking.type",
                value: "adaptive",
              },
              {
                keyName: "thinking.display",
                value: thinkingOptions ? "summarized" : "omitted",
              },
            ];
            l &&
              u.push({
                keyName: "output_config.effort",
                value: l,
              });
            return u;
          },
        },
      });
    } catch (error) {
      if ("invalid_parameter" === error.code)
        return {
          error: error.message,
        };
      throw error;
    }
    f = {
      ...f,
      ...eb,
      ...extras,
    };
    if (promptCachingEnabled && modelInfo.promptCachingSupported) {
      let s = "extended" === promptCachingEnabled ? "1h" : "5m";
      [ef] = processMessages({
        messages: [ef],
        mode: s,
      });
      (({ endpoint: o, headers: s }) => {
        let l,
          u = s?.["x-target-endpoint"] || o;
        if (!u) return false;
        try {
          l = new URL(u);
        } catch (error) {
          return false;
        }
        return "api.anthropic.com" === l.hostname;
      })({
        endpoint,
        headers: g,
      })
        ? (f.cache_control = {
            type: "ephemeral",
            ttl: s,
          })
        : (eu = processMessages({
            messages: eu,
            mode: s,
          }));
      f = {
        ...f,
        ...(ef?.content
          ? {
              system: ef.content,
            }
          : {}),
        messages: eu,
      };
    }
    modelInfo.thinkingBindingControls &&
      (f.thinking?.type === "enabled" || f.thinking?.type === "adaptive") &&
      (f.thinking.block_binding = {
        prefix_mismatch_behavior: "drop_block",
      });
    onRequestPrepared &&
      onRequestPrepared({
        endpoint,
        headers: g,
        body: f,
      });
    if ("tm_internal_bedrock_sdk://" === endpoint) {
      let { getBedrockClaudeResponse } =
        customLLMDependencies?.["tm_internal_bedrock_sdk://"] || {};
      if (getBedrockClaudeResponse) {
        let { awsAccessKey, awsSecretKey, awsRegion } = headers;
        delete headers.awsAccessKey;
        delete headers.awsSecretKey;
        delete headers.awsRegion;
        el = await getBedrockClaudeResponse({
          body: f,
          headers: {
            "Content-Type": "application/json",
            "anthropic-version": "2023-06-01",
            ...headers,
          },
          keys: {
            awsAccessKey,
            awsSecretKey,
            awsRegion,
          },
        });
      } else
        throw Error(
          "Anthropic Bedrock SDK is not available for use directly in the browser. This limitation is set by Anthropic/AWS. Checkout our team version that support server-side LLMs at https://custom.typingmnd.com",
        );
    } else
      try {
        el = await fetchUrl(endpoint, {
          method: "POST",
          signal,
          headers: g,
          body: JSON.stringify(f),
        });
      } catch (error) {
        if (error instanceof TypeError)
          return {
            code: "client_fetch_error",
            error:
              "Could not connect to the API. Please check your network connection and try again (code: 3).",
          };
        throw error;
      }
  } catch (error) {
    if ("AbortError" === error.name) return void onAborted();
    throw error;
  }
  if (500 === el.status) {
    let o = await el
      .clone()
      .json()
      .catch(() => null);
    return {
      status: el.status,
      error:
        o?.userMessage ||
        "Could not connect to Claude API. Please try again later. This could be because Claude's server is experiencing high demand and rejected your request.",
    };
  }
  if (el.status >= 400) {
    let o;
    try {
      o = await el.clone().json();
    } catch (error) {
      console.error("Could not parse JSON response from Claude API", error);
      console.error("Original error message:", await el.clone().text());
      return {
        status: el.status,
        error:
          "Sorry, this model is currently experiencing a problem from the server side. Please try again later or select another model. Open the console log to see the original error message.",
      };
    }
    if (o.userMessage)
      return {
        status: el.status,
        error: o.userMessage,
      };
    if ("tm_not_authorized" === o.code)
      return {
        status: el.status,
        error: "Your session has expired. Please reload the app and try again.",
      };
    if ("access_denied" === o.error)
      return {
        status: el.status,
        error:
          "Access denied. Please try to reopen the app. If the issue persists, please contact support.",
      };
    if (o.error?.code === "setapp_refresh_token_failed") {
      window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
        "SETAPP_REFRESH_TOKEN_FAILED",
      );
      return {
        status: el.status,
        error:
          "Your login session has expired. Please close the app and reopen again.",
      };
    }
    if (429 === el.status)
      return o.userMessage
        ? {
            status: el.status,
            error: o.userMessage,
          }
        : {
            status: el.status,
            error:
              "Claude has rejected your request with error code 429. Here are the possible reasons: 1. You are sending requests too quickly; 2. You have hit your maximum monthly spend (hard limit); 3. The model is currently overloaded. Here is the error message from Claude: " +
              (o.error?.message || ""),
          };
    if (o.error && "authentication_error" === o.error.type) {
      let o = headers?.["x-api-key"];
      return "string" == typeof o && o.startsWith("encrypted-")
        ? {
            status: el.status,
            error: "API Key is locked, please unlock it first.",
          }
        : {
            status: el.status,
            error: "Invalid API key or the API key has been revoked.",
          };
    }
    return o.error && "context_length_exceeded" === o.error.code
      ? {
          status: el.status,
          code: "context_length_exceeded",
          error: o.error?.message,
        }
      : o.error && "invalid_request_error" === o.error.type && o.error.message
        ? {
            status: el.status,
            error: "Request failed. Error details: " + o.error.message,
          }
        : o.error && o.userMessage
          ? {
              status: el.status,
              error: o.userMessage,
            }
          : {
              status: el.status,
              error:
                claudeNetworkErrorMessage +
                " Technical details: " +
                JSON.stringify(o),
              serverError: o,
            };
  }
  if (!el.ok)
    return {
      status: el.status,
      error: claudeNetworkErrorMessage + " Technical details: Not OK.",
    };
  let ew = el.headers.get("x-remaining-free-messages");
  ew && onFreeMessagesCountChanged(Number(ew));
  let eS = null,
    ex = null,
    ev = false,
    eE = ec && !stream,
    eA = (el.headers.get("content-type") || "").includes("application/json");
  if (ec && !(eE && eA)) {
    if ("u" < typeof TextDecoderStream)
      return {
        error:
          "Your browser doesn't support streaming response. Please upgrade your browser to the latest version or turn off streaming.",
      };
    let o = el.body.pipeThrough(new TextDecoderStream()).getReader(),
      s = {
        content: "",
      };
    eE || onStreamStarted();
    let c = null,
      d = (o) => {
        if (eE) {
          c ||= o;
          return;
        }
        onStreamError(o);
      },
      m = (o) => {
        if (eE) return;
        let s = v(o?.content),
          l = A(transformAnthropicCodeExecution(o?.content)),
          u = Array.isArray(o?.content)
            ? o.content.filter((o) => "tool_use" === o.type)
            : [];
        onStreamTextChunk({
          ...o,
          ...(l
            ? {
                content: l,
              }
            : {}),
          ...(s
            ? {
                webSearch: s,
              }
            : {}),
          ...(u.length
            ? {
                tool_calls: u.map((o, s) => ({
                  index: s,
                  id: o.id,
                  type: "function",
                  function: {
                    name: o.name,
                    arguments:
                      "string" == typeof o.input_json_string
                        ? o.input_json_string
                        : JSON.stringify(o.input ?? {}),
                  },
                  ...("string" == typeof o.input_json_string
                    ? {
                        incomplete: true,
                      }
                    : {}),
                })),
              }
            : {}),
        });
      };
    try {
      let l = "",
        u = "",
        c = false;
      for (;;) {
        let { value, done } = await o.read();
        if (done || c) break;
        for (let o of value) {
          u += o;
          ":" === o && "data:" === u && (u = "");
          if ("\n" === o && u) {
            if ("[DONE]" === u.trim()) {
              c = true;
              break;
            }
            if (u.startsWith("event:")) {
              l = u.replace("event:", "").trim();
              u = "";
              continue;
            }
            ProviderToolMessageConversion(l, s, u, m, d);
            l = "";
            u = "";
          }
        }
      }
    } catch (error) {
      if ("AbortError" === error.name) {
        o.releaseLock();
        ev = true;
      } else d(error);
    }
    if (eE && ev) return void onAborted();
    if (c)
      return {
        error: c.message,
      };
    if (eE && !s.stop_reason)
      return {
        error:
          "The response from Claude ended before it was complete. Please try again.",
      };
    let h = s.usage?.output_tokens || estimateTokenCountMemoized(s.content),
      g =
        s.usage?.input_tokens ||
        estimateTokenCountMemoized(
          eg.map((o) => getMessageText(o.content)).join("\n"),
        ),
      f = s.usage?.cache_creation?.ephemeral_1h_input_tokens || 0,
      y = (s.usage?.cache_creation_input_tokens || 0) - f,
      _ = s.usage?.cache_read_input_tokens || 0;
    eS = {
      ...s,
      ...(ev
        ? {
            tmMetadata: {
              incomplete: true,
            },
          }
        : {}),
    };
    ex = {
      completion_tokens: h,
      prompt_tokens: g,
      cache_creation_input_tokens: y,
      extended_cache_creation_input_tokens: f,
      cache_read_input_tokens: _,
      total_tokens: h + g + y + f + _,
    };
  } else {
    let o = await el.json();
    eS = o;
    let s = o.usage?.cache_creation?.ephemeral_1h_input_tokens || 0,
      l = (o.usage?.cache_creation_input_tokens || 0) - s,
      u = o.usage?.cache_read_input_tokens || 0;
    ex = {
      completion_tokens: o.usage?.output_tokens,
      prompt_tokens: o.usage?.input_tokens,
      cache_creation_input_tokens: l,
      cache_read_input_tokens: u,
      extended_cache_creation_input_tokens: s,
      total_tokens: o.usage?.output_tokens + o.usage?.input_tokens + l + s + u,
    };
  }
  Array.isArray(eS.content) &&
    (eS.content = eS.content.filter(
      (o) =>
        !(
          ("tool_use" === o.type || "server_tool_use" === o.type) &&
          o.name?.startsWith("openrouter:")
        ),
    ));
  if (eS?.stop_reason === "refusal") {
    let o = eS.stop_details?.explanation?.trim();
    return {
      error: [
        "Claude declined this request because it triggered a safety classifier. Please try again or switch to another model.",
        o ? `Details: ${o}` : null,
      ]
        .filter(Boolean)
        .join(" "),
    };
  }
  let ek =
    Array.isArray(eS.content) &&
    eS.content.filter((o) => "tool_use" === o.type);
  if (ek?.length) {
    let o = eS.content.filter((o) => "tool_use" !== o.type);
    eS.content = o.length ? o : "";
    let s = ek.filter((o) => "string" != typeof o.input_json_string);
    s.length &&
      (eS.tool_calls = s.map((o, s) => ({
        index: s,
        id: o.id,
        type: "function",
        function: {
          name: o.name,
          arguments: JSON.stringify(o.input),
        },
      })));
  }
  let eI = v(eS.content);
  eI && (eS.webSearch = eI);
  eS.content = transformAnthropicCodeExecution(eS.content);
  if (providerTools?.includes("PROVIDER_CODE_EXECUTION")) {
    let s = await handleContentEndpoint({
      content: eS.content,
      endpoint: headers["x-target-endpoint"] || endpoint,
      headers,
    });
    s?.length && (eS.content = [...eS.content, ...s]);
  }
  let eC = A(eS.content);
  eC && (eS.content = eC);
  return {
    response: {
      ...eS,
      usage: ex,
      finish: "max_tokens" === (es = eS?.stop_reason) ? "length" : es,
    },
  };
}
