import { CopyContentButton } from "../../../shared/ui/CopyContentButton.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.jsx";
import { ContentBlock } from "./MessageContent.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.js";
import {
  TM_PLUGIN_OUTPUT_TYPE,
  PLUGIN_OUTPUT_TYPE,
} from "../../../shared/constants/ApplicationConstants.js";
import { getMessageText } from "./messageText.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { getPluginFunctions } from "../../../services/storage/ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ToolboxCodeInput } from "../../plugins/ToolboxCodeInput.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.jsx";
import { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.js";
import { ToolResultScrollArea } from "../../../shared/ui/layout/ToolResultScrollArea.jsx";
import {
  ErrorHeading,
  ErrorRow,
  ErrorSection,
  FailedText,
  ToolCallFunctionName,
  ToolCallMessage,
  ToolCallTitle,
} from "./ToolCallDetailsElements.jsx";

export function ToolCallDetails({
  toolCall,
  lookupPluginByCallParam,
  getToolResultMessage,
}) {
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
  const json = getJson(arguments2);
  const content = matches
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
            <ToolCallTitle>
              {plugin?.title ||
                title ||
                translate({
                  id: "rao7kk" /* Unknown tool */,
                })}
            </ToolCallTitle>
            {toolCall.function?.name ? (
              <ToolCallFunctionName>
                {toolCall.function.name}
              </ToolCallFunctionName>
            ) : null}
          </Stack>
        </Row>
        <FailedText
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
        </FailedText>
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
            content={json}
          />
        </div>
        {language && typeof input?.code == "string" ? (
          <ToolboxCodeInput input={input} language={language} />
        ) : (
          <pre className={codeClassName}>{json}</pre>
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
          {matches || !toolResultMessage ? (
            <ToolCallMessage>
              {matches ? (
                <Trans id="bj7dDK" /* No output. See error details below. */ />
              ) : (
                <Trans id="Du-Agp" /* Waiting for tool output… */ />
              )}
            </ToolCallMessage>
          ) : matches3 ? (
            <ToolResultScrollArea>
              {items.map((block) => (
                <ContentBlock block={block} key={block.id} />
              ))}
            </ToolResultScrollArea>
          ) : Array.isArray(toolResultMessage.content) ? (
            <ToolResultScrollArea>
              {toolResultMessage.content.map((block, index) => (
                <ContentBlock block={block} key={index} />
              ))}
            </ToolResultScrollArea>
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
        <ErrorSection
          as="section"
          aria-label={translate({
            id: "SlfejT" /* Error */,
          })}
        >
          <ErrorRow>
            <ErrorHeading>
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="SlfejT" /* Error */ />
            </ErrorHeading>
            <CopyContentButton
              data-element-id="tool-call-error-copy-button"
              content={content}
            />
          </ErrorRow>
          <pre className={`${codeClassName} text-red-700 dark:text-red-300`}>
            {content}
          </pre>
        </ErrorSection>
      ) : null}
    </Stack>
  );
}
