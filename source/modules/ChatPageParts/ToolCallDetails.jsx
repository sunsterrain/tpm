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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      return value6 != null ? JSON.stringify(value6, null, 2) : value5;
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
    <Stack space="5" minZero>
      <Stack as="header" layout="wrap" align="center" gapX="4" gapY="2">
        <Stack layout="row" minZero grow align="center" gap="3">
          <Text tone="soft" layout="row" noShrink>
            <PluginIcon size="medium" plugin={plugin} />
          </Text>
          <Stack minZero>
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
          </Stack>
        </Stack>
        <Text
          scale="xs"
          layout="inlineFlex"
          gap="1"
          noShrink
          className={`ms-auto h-6 items-center ${matches ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}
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
              <Text aria-hidden="true" tone="faint">
                ·
              </Text>
              <Text
                className="tabular-nums"
                tone="soft"
                data-tooltip-id="global"
                data-tooltip-content={_10({
                  id: "ZBRgS8",
                })}
              >
                <Text srOnly>
                  <Trans id="ZBRgS8" />
                  {":"}{" "}
                </Text>
                {value3}s
              </Text>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </Text>
      </Stack>
      <section
        className={text}
        aria-label={_10({
          id: "XU5AOg",
        })}
      >
        <div className={text2}>
          <Text as="h4" scale="sm" weight="medium">
            <Trans id="XU5AOg" />
          </Text>
          <CopyContentButton
            data-element-id="tool-call-input-copy-button"
            content={content}
          />
        </div>
        {language && typeof input?.code == "string" ? (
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
            <Text as="h4" scale="sm" weight="medium">
              <Trans id="gh06VD" />
            </Text>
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
            <Text as="p" px="4" py="4" scale="xs" tone="grayMuted">
              {value}
            </Text>
          ) : matches3 ? (
            <Stack padding="4" space="3" className="max-h-80" overflow="auto">
              {items.map((item) => (
                <BlockView block={item} key={item.id} />
              ))}
            </Stack>
          ) : Array.isArray(toolResultMessage.content) ? (
            <Stack padding="4" space="3" className="max-h-80" overflow="auto">
              {toolResultMessage.content.map((item, index) => (
                <BlockView block={item} key={index} />
              ))}
            </Stack>
          ) : messageText ? (
            <pre className={text3}>{callback(messageText)}</pre>
          ) : (
            <Text as="p" padding="4" scale="xs" tone="captionGray">
              <Trans id="3wtgHN" />
            </Text>
          )}
        </section>
      ) : null}
      {matches && !value4 ? (
        <Stack
          as="section"
          overflow="hidden"
          rounded="xl"
          bordered
          className="border-red-200 dark:border-red-900"
          aria-label={_10({
            id: "SlfejT",
          })}
        >
          <Stack
            layout="row"
            align="center"
            justify="between"
            gap="3"
            px="4"
            py="2"
            borderBottom
            className="border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30"
          >
            <Text
              as="h4"
              layout="row"
              gap="2"
              scale="sm"
              weight="medium"
              tone="danger"
            >
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="SlfejT" />
            </Text>
            <CopyContentButton
              data-element-id="tool-call-error-copy-button"
              content={content2}
            />
          </Stack>
          <pre className={`${text3} text-red-700 dark:text-red-300`}>
            {content2}
          </pre>
        </Stack>
      ) : null}
    </Stack>
  );
}
