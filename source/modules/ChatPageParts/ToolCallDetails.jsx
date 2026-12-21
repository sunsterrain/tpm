import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { ToolboxSection6 } from "../ChatPage.jsx";
import { BlockView } from "../MessageContent.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { ATTACHMENT_REF_TYPE } from "../chat/AttachmentReferenceResolver.jsx";
import {
  TM_PLUGIN_OUTPUT_TYPE,
  PLUGIN_OUTPUT_TYPE,
} from "../state/ApplicationConstants.jsx";
import { getMessageText, tryParseJson } from "../ChatUtilities.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { InputLanguageView } from "./InputLanguageView.jsx";
import { FaintSlateText, ScreenReaderOnly } from "../components/text/Text.jsx";
export function ToolCallDetails({
  toolCall,
  lookupPluginByCallParam,
  getToolResultMessage,
}) {
  let value,
    { i18n, _: _10 } = useLingui();
  if (!toolCall) return null;
  let plugin = lookupPluginByCallParam?.(toolCall),
    value2 = plugin
      ? getPluginFunctions(plugin).find(
          (item) => item.id === toolCall.pluginFunctionID,
        )
      : null,
    toolResultMessage = getToolResultMessage?.(toolCall),
    matches = toolResultMessage?.format === "error",
    startedAt = toolResultMessage?.toolExecution?.startedAt,
    finishedAt = toolResultMessage?.toolExecution?.finishedAt,
    matches2 =
      Number.isFinite(startedAt) &&
      Number.isFinite(finishedAt) &&
      finishedAt >= startedAt,
    value3 = matches2
      ? i18n.number((finishedAt - startedAt) / 1e3, {
          maximumFractionDigits: 3,
        })
      : null,
    messageText = getMessageText(toolResultMessage?.content),
    value4 = [TM_PLUGIN_OUTPUT_TYPE, PLUGIN_OUTPUT_TYPE].some((item) =>
      (messageText || "").startsWith(`<${item}`),
    ),
    items = value4
      ? (toolResultMessage?.pluginResponse?.files || []).filter(
          (item) => item?.type === ATTACHMENT_REF_TYPE && item.id,
        )
      : [],
    matches3 = items.length > 0,
    arguments2 = toolCall.function?.arguments || "{}",
    input = tryParseJson(arguments2),
    language =
      plugin?.uuid === ToolboxSection6.f.uuid
        ? {
            toolbox_run_js: "javascript",
            toolbox_run_python: "python",
          }[toolCall.function?.name]
        : null,
    callback = (value5) => {
      let value6 = tryParseJson(value5);
      return null != value6 ? JSON.stringify(value6, null, 2) : value5;
    },
    content = callback(arguments2),
    content2 = matches
      ? messageText ||
        JSON.stringify(toolResultMessage.content, null, 2) ||
        _10({
          id: "OvFVjH",
        })
      : "",
    _ = !matches && !value4 && !!messageText,
    title =
      toolCall.annotations?.title || value2?.name || toolCall.function?.name,
    text =
      "overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700",
    text2 =
      "flex items-center justify-between gap-3 px-4 py-2 border-b border-gray-200 dark:border-gray-700",
    text3 =
      "p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words max-h-64 overflow-auto bg-gray-50 dark:bg-gray-900/50";
  return (
    <div className="space-y-5 min-w-0">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex shrink-0 items-center text-slate-500 dark:text-slate-400">
            <PluginIcon size="medium" plugin={plugin} />
          </span>
          <div className="min-w-0">
            <h3 className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white">
              {plugin?.title ||
                title ||
                _10({
                  id: "rao7kk",
                })}
            </h3>
            {toolCall.function?.name ? (
              <code className="mt-0.5 block break-all text-xs leading-4 text-slate-500 dark:text-slate-400">
                {toolCall.function.name}
              </code>
            ) : null}
          </div>
        </div>
        <span
          className={`ms-auto inline-flex h-6 shrink-0 items-center gap-1 text-xs ${matches ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}
        >
          {matches ? (
            <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : toolResultMessage ? (
            <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : null}
          {matches ? (
            <Trans id="7Bj3x9" />
          ) : toolResultMessage ? (
            <Trans id="qqWcBV" />
          ) : (
            <Trans id="UbRKMZ" />
          )}
          {matches2 ? (
            <ReactJsxRuntime.Fragment>
              <FaintSlateText aria-hidden="true">·</FaintSlateText>
              <span
                className="tabular-nums text-slate-500 dark:text-slate-400"
                data-tooltip-id="global"
                data-tooltip-content={_10({
                  id: "ZBRgS8",
                })}
              >
                <ScreenReaderOnly>
                  <Trans id="ZBRgS8" />
                  {":"}{" "}
                </ScreenReaderOnly>
                {value3}s
              </span>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </span>
      </header>
      <section
        className={text}
        aria-label={_10({
          id: "XU5AOg",
        })}
      >
        <div className={text2}>
          <h4 className="text-sm font-medium">
            <Trans id="XU5AOg" />
          </h4>
          <CopyContentButton
            data-element-id="tool-call-input-copy-button"
            content={content}
          />
        </div>
        {language && "string" == typeof input?.code ? (
          <InputLanguageView input={input} language={language} />
        ) : (
          <pre className={text3}>{content}</pre>
        )}
      </section>
      {!value4 || matches3 ? (
        <section
          className={text}
          aria-label={_10({
            id: "gh06VD",
          })}
        >
          <div className={text2}>
            <h4 className="text-sm font-medium">
              <Trans id="gh06VD" />
            </h4>
            {_ ? (
              <CopyContentButton
                data-element-id="tool-call-output-copy-button"
                content={messageText}
              />
            ) : null}
          </div>
          {(matches
            ? (value = <Trans id="bj7dDK" />)
            : toolResultMessage || (value = <Trans id="Du-Agp" />),
          value) ? (
            <p className="px-4 py-4 text-xs text-gray-500 dark:text-gray-400">
              {value}
            </p>
          ) : matches3 ? (
            <div className="p-4 space-y-3 max-h-80 overflow-auto">
              {items.map((item) => (
                <BlockView block={item} key={item.id} />
              ))}
            </div>
          ) : Array.isArray(toolResultMessage.content) ? (
            <div className="p-4 space-y-3 max-h-80 overflow-auto">
              {toolResultMessage.content.map((item, index) => (
                <BlockView block={item} key={index} />
              ))}
            </div>
          ) : messageText ? (
            <pre className={text3}>{callback(messageText)}</pre>
          ) : (
            <p className="p-4 text-xs text-gray-500">
              <Trans id="3wtgHN" />
            </p>
          )}
        </section>
      ) : null}
      {matches && !value4 ? (
        <section
          className="overflow-hidden rounded-xl border border-red-200 dark:border-red-900"
          aria-label={_10({
            id: "SlfejT",
          })}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30">
            <h4 className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="SlfejT" />
            </h4>
            <CopyContentButton
              data-element-id="tool-call-error-copy-button"
              content={content2}
            />
          </div>
          <pre className={`${text3} text-red-700 dark:text-red-300`}>
            {content2}
          </pre>
        </section>
      ) : null}
    </div>
  );
}
