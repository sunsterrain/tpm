import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import "../ChatPage.jsx";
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
import { ToolboxCodeInput } from "./ToolboxCodeInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
export function ToolCallDetails({
  toolCall,
  lookupPluginByCallParam,
  getToolResultMessage,
}) {
  let message;
  const { i18n, _: translate } = useLingui();
  if (!toolCall) return null;
  const plugin = lookupPluginByCallParam?.(toolCall);
  const pluginFunction = plugin
    ? getPluginFunctions(plugin).find(
        (pluginFunction) => pluginFunction.id === toolCall.pluginFunctionID,
      )
    : null;
  const toolResultMessage = getToolResultMessage?.(toolCall);
  const matches = toolResultMessage?.format === "error";
  const startedAt = toolResultMessage?.toolExecution?.startedAt;
  const finishedAt = toolResultMessage?.toolExecution?.finishedAt;
  const matches2 =
    Number.isFinite(startedAt) &&
    Number.isFinite(finishedAt) &&
    finishedAt >= startedAt;
  const durationSeconds = matches2
    ? i18n.number((finishedAt - startedAt) / 1e3, {
        maximumFractionDigits: 3,
      })
    : null;
  const messageText = getMessageText(toolResultMessage?.content);
  const isPluginOutput = [TM_PLUGIN_OUTPUT_TYPE, PLUGIN_OUTPUT_TYPE].some(
    (item) => (messageText || "").startsWith(`<${item}`),
  );
  const items = isPluginOutput
    ? (toolResultMessage?.pluginResponse?.files || []).filter(
        (file) => file?.type === ATTACHMENT_REF_TYPE && file.id,
      )
    : [];
  const matches3 = items.length > 0;
  const arguments2 = toolCall.function?.arguments || "{}";
  const input = tryParseJson(arguments2);
  const language =
    plugin?.uuid === TOOLBOX_PLUGIN.uuid
      ? {
          toolbox_run_js: "javascript",
          toolbox_run_python: "python",
        }[toolCall.function?.name]
      : null;
  const getJson = (messageText) => {
    const parsedJson = tryParseJson(messageText);
    return parsedJson != null
      ? JSON.stringify(parsedJson, null, 2)
      : messageText;
  };
  const content = getJson(arguments2);
  const content2 = matches
    ? messageText ||
      JSON.stringify(toolResultMessage.content, null, 2) ||
      translate({
        id: "OvFVjH" /* Tool execution failed */,
      })
    : "";
  const _ = !matches && !isPluginOutput && !!messageText;
  const title =
    toolCall.annotations?.title ||
    pluginFunction?.name ||
    toolCall.function?.name;
  const sectionClassName =
    "overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700";
  const containerClassName =
    "flex items-center justify-between gap-3 px-4 py-2 border-b border-gray-200 dark:border-gray-700";
  const codeClassName =
    "p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words max-h-64 overflow-auto bg-gray-50 dark:bg-gray-900/50";
  return (
    <Stack space="5" minZero>
      <WrappingRow as="header" align="center" gapX="4" gapY="2">
        <Row minZero grow gap="3">
          <InlineRow tone="soft" noShrink>
            <PluginIcon size="medium" plugin={plugin} />
          </InlineRow>
          <Stack minZero>
            <h3 className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white">
              {plugin?.title ||
                title ||
                translate({
                  id: "rao7kk" /* Unknown tool */,
                })}
            </h3>
            {toolCall.function?.name ? (
              <CodeText
                tone="soft"
                scale="xs"
                block
                mt="0.5"
                breakAll
                className="leading-4"
              >
                {toolCall.function.name}
              </CodeText>
            ) : null}
          </Stack>
        </Row>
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
            <Trans id="7Bj3x9" /* Failed */ />
          ) : toolResultMessage ? (
            <Trans id="qqWcBV" /* Completed */ />
          ) : (
            <Trans id="UbRKMZ" /* Pending */ />
          )}
          {matches2 ? (
            <>
              <Text aria-hidden="true" tone="faint">
                ·
              </Text>
              <Text
                tabular
                tone="soft"
                data-tooltip-id="global"
                data-tooltip-content={translate({
                  id: "ZBRgS8" /* Execution time */,
                })}
              >
                <ScreenReaderText>
                  <Trans id="ZBRgS8" /* Execution time */ />
                  {":"}{" "}
                </ScreenReaderText>
                {durationSeconds}s
              </Text>
            </>
          ) : null}
        </Text>
      </WrappingRow>
      <section
        className={sectionClassName}
        aria-label={translate({
          id: "XU5AOg" /* Input */,
        })}
      >
        <div className={containerClassName}>
          <Heading level={4} scale="sm" weight="medium">
            <Trans id="XU5AOg" /* Input */ />
          </Heading>
          <CopyContentButton
            data-element-id="tool-call-input-copy-button"
            content={content}
          />
        </div>
        {language && typeof input?.code == "string" ? (
          <ToolboxCodeInput input={input} language={language} />
        ) : (
          <pre className={codeClassName}>{content}</pre>
        )}
      </section>
      {!isPluginOutput || matches3 ? (
        <section
          className={sectionClassName}
          aria-label={translate({
            id: "gh06VD" /* Output */,
          })}
        >
          <div className={containerClassName}>
            <Heading level={4} scale="sm" weight="medium">
              <Trans id="gh06VD" /* Output */ />
            </Heading>
            {_ ? (
              <CopyContentButton
                data-element-id="tool-call-output-copy-button"
                content={messageText}
              />
            ) : null}
          </div>
          {(matches
            ? (message = (
                <Trans id="bj7dDK" /* No output. See error details below. */ />
              ))
            : toolResultMessage ||
              (message = <Trans id="Du-Agp" /* Waiting for tool output… */ />),
          message) ? (
            <Paragraph px="4" py="4" scale="xs" tone="grayMuted">
              {message}
            </Paragraph>
          ) : matches3 ? (
            <Stack padding="4" space="3" className="max-h-80" overflow="auto">
              {items.map((block) => (
                <BlockView block={block} key={block.id} />
              ))}
            </Stack>
          ) : Array.isArray(toolResultMessage.content) ? (
            <Stack padding="4" space="3" className="max-h-80" overflow="auto">
              {toolResultMessage.content.map((block, index) => (
                <BlockView block={block} key={index} />
              ))}
            </Stack>
          ) : messageText ? (
            <pre className={codeClassName}>{getJson(messageText)}</pre>
          ) : (
            <Paragraph padding="4" scale="xs" tone="captionGray">
              <Trans id="3wtgHN" /* No output returned. */ />
            </Paragraph>
          )}
        </section>
      ) : null}
      {matches && !isPluginOutput ? (
        <Stack
          as="section"
          overflow="hidden"
          rounded="xl"
          bordered
          line="danger"
          className="dark:border-red-900"
          aria-label={translate({
            id: "SlfejT" /* Error */,
          })}
        >
          <SplitRow
            gap="3"
            px="4"
            py="2"
            borderBottom
            line="danger"
            fill="danger"
            className="dark:border-red-900 dark:bg-red-950/30"
          >
            <Heading
              level={4}
              layout="row"
              gap="2"
              scale="sm"
              weight="medium"
              tone="danger"
            >
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="SlfejT" /* Error */ />
            </Heading>
            <CopyContentButton
              data-element-id="tool-call-error-copy-button"
              content={content2}
            />
          </SplitRow>
          <pre className={`${codeClassName} text-red-700 dark:text-red-300`}>
            {content2}
          </pre>
        </Stack>
      ) : null}
    </Stack>
  );
}
