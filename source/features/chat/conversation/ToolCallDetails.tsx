import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { CopyContentButton } from "../../../shared/ui/CopyContentButton.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";
import { ContentBlock } from "./MessageContent.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { ATTACHMENT_REF_TYPE } from "../../attachments/AttachmentReferenceResolver.ts";
import {
  TM_PLUGIN_OUTPUT_TYPE,
  PLUGIN_OUTPUT_TYPE,
} from "../../../shared/constants/ApplicationConstants.ts";
import { getMessageText } from "./messageText.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { getPluginFunctions } from "../../../services/storage/ChatStorage.ts";
import { useLingui, Trans } from "@lingui/react";
import { ToolboxInputDetails } from "../../plugins/ToolboxInputDetails.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.ts";
import { ToolResultScrollArea } from "../ui/ToolResultScrollArea.tsx";
import {
  ErrorHeading,
  ErrorRow,
  ErrorSection,
  FailedText,
  ToolCallFunctionName,
  ToolCallMessage,
  ToolCallTitle,
} from "./ToolCallDetailsElements.tsx";
import type { ContentPart, Message, ToolCall } from "../../../shared/types";
import type { Key } from "react";

interface ToolCallResultContentProps {
  hasError: boolean;
  toolResultMessage: Message | undefined;
  hasFiles: boolean;
  outputFiles: any[];
  messageText: string;
  codeClassName: string;
  getJson: (messageText: string) => string;
}

function ToolCallResultContent({
  hasError,
  toolResultMessage,
  hasFiles,
  outputFiles,
  messageText,
  codeClassName,
  getJson,
}: ToolCallResultContentProps) {
  if (hasError || !toolResultMessage)
    return (
      <ToolCallMessage>
        {hasError ? (
          <Trans id="bj7dDK" /* No output. See error details below. */ />
        ) : (
          <Trans id="Du-Agp" /* Waiting for tool output… */ />
        )}
      </ToolCallMessage>
    );
  if (hasFiles)
    return (
      <ToolResultScrollArea>
        {outputFiles.map((block) => (
          <ContentBlock block={block} key={block.id} />
        ))}
      </ToolResultScrollArea>
    );
  if (Array.isArray(toolResultMessage.content))
    return (
      <ToolResultScrollArea>
        {toolResultMessage.content.map((block: ContentPart, index: Key) => (
          <ContentBlock block={block} key={index} />
        ))}
      </ToolResultScrollArea>
    );
  if (messageText) return <pre className={codeClassName}>{getJson(messageText)}</pre>;
  return (
    <Paragraph padding="4" scale="xs" tone="captionGray">
      <Trans id="3wtgHN" /* No output returned. */ />
    </Paragraph>
  );
}

interface ToolCallDetailsProps {
  toolCall: any;
  lookupPluginByCallParam: (call: any) => any;
  getToolResultMessage: any;
}

export function ToolCallDetails({
  toolCall,
  lookupPluginByCallParam,
  getToolResultMessage,
}: ToolCallDetailsProps) {
  const { i18n, _: translate } = useLingui();
  if (!toolCall) return null;
  const plugin = lookupPluginByCallParam?.(toolCall);
  const pluginFunction = plugin
    ? getPluginFunctions(plugin).find(
        (pluginFunction) => pluginFunction.id === toolCall.pluginFunctionID,
      )
    : null;
  const toolResultMessage = getToolResultMessage?.(toolCall);
  const hasError = toolResultMessage?.format === "error";
  const startedAt = toolResultMessage?.toolExecution?.startedAt;
  const finishedAt = toolResultMessage?.toolExecution?.finishedAt;
  const hasDuration =
    Number.isFinite(startedAt) && Number.isFinite(finishedAt) && finishedAt >= startedAt;
  const durationSeconds = hasDuration
    ? i18n.number((finishedAt - startedAt) / 1000, {
        maximumFractionDigits: 3,
      })
    : null;
  const messageText = getMessageText(toolResultMessage?.content);
  const isPluginOutput = [TM_PLUGIN_OUTPUT_TYPE, PLUGIN_OUTPUT_TYPE].some((item) =>
    (messageText || "").startsWith(`<${item}`),
  );
  const outputFiles = isPluginOutput
    ? (toolResultMessage?.pluginResponse?.files || []).filter(
        (file: any) => file?.type === ATTACHMENT_REF_TYPE && file.id,
      )
    : [];
  const hasFiles = outputFiles.length > 0;
  const argumentsText = toolCall.function?.arguments || "{}";
  const input = tryParseJson(argumentsText);
  const language =
    plugin?.uuid === TOOLBOX_PLUGIN.uuid
      ? (
          {
            toolbox_run_js: "javascript",
            toolbox_run_python: "python",
          } as Record<string, any>
        )[toolCall.function?.name]
      : null;
  const getJson = (messageText: string) => {
    const parsedJson = tryParseJson(messageText);
    return parsedJson != null ? JSON.stringify(parsedJson, null, 2) : messageText;
  };
  const json = getJson(argumentsText);
  const resultText = hasError
    ? messageText ||
      JSON.stringify(toolResultMessage.content, null, 2) ||
      translate({
        id: "OvFVjH" /* Tool execution failed */,
      })
    : "";
  const hasTextOutput = !hasError && !isPluginOutput && !!messageText;
  const title = toolCall.annotations?.title || pluginFunction?.name || toolCall.function?.name;
  const sectionClassName = "overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700";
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
              <ToolCallFunctionName>{toolCall.function.name}</ToolCallFunctionName>
            ) : null}
          </Stack>
        </Row>
        <FailedText ms="auto" h="6" alignItems="center" tone={hasError ? "danger" : "soft"}>
          {hasError ? (
            <AlertCircleIcon size="3.5" aria-hidden="true" />
          ) : toolResultMessage ? (
            <CheckIcon size="3.5" aria-hidden="true" />
          ) : null}
          {hasError ? (
            <Trans id="7Bj3x9" /* Failed */ />
          ) : toolResultMessage ? (
            <Trans id="qqWcBV" /* Completed */ />
          ) : (
            <Trans id="UbRKMZ" /* Pending */ />
          )}
          {hasDuration ? (
            <>
              <Text aria-hidden="true" tone="faint">
                ·
              </Text>
              <Text
                tabular
                tone="soft"
                {...tooltip(
                  translate({
                    id: "ZBRgS8" /* Execution time */,
                  }),
                )}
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
      <Box
        as="section"
        line="gray"
        rounded="xl"
        overflow="hidden"
        bordered
        aria-label={translate({
          id: "XU5AOg" /* Input */,
        })}
      >
        <Row line="gray" justify="between" gap="3" px="4" py="2" borderBottom>
          <Heading level={4} scale="sm" weight="medium">
            <Trans id="XU5AOg" /* Input */ />
          </Heading>
          <CopyContentButton data-element-id="tool-call-input-copy-button" content={json} />
        </Row>
        {language && typeof input?.code == "string" ? (
          <ToolboxInputDetails input={input} language={language} />
        ) : (
          <Text
            as="pre"
            wrapText="keepAndWrap"
            scale="xs"
            padding="4"
            fill="grayFaint"
            leading="relaxed"
            mono
            scroll="auto"
            maxHeight="64"
            className="dark:bg-gray-900/50"
          >
            {json}
          </Text>
        )}
      </Box>
      {!isPluginOutput || hasFiles ? (
        <Box
          as="section"
          line="gray"
          rounded="xl"
          overflow="hidden"
          bordered
          aria-label={translate({
            id: "gh06VD" /* Output */,
          })}
        >
          <Row line="gray" justify="between" gap="3" px="4" py="2" borderBottom>
            <Heading level={4} scale="sm" weight="medium">
              <Trans id="gh06VD" /* Output */ />
            </Heading>
            {hasTextOutput ? (
              <CopyContentButton
                data-element-id="tool-call-output-copy-button"
                content={messageText}
              />
            ) : null}
          </Row>
          <ToolCallResultContent
            hasError={hasError}
            toolResultMessage={toolResultMessage}
            hasFiles={hasFiles}
            outputFiles={outputFiles}
            messageText={messageText}
            codeClassName={codeClassName}
            getJson={getJson}
          />
        </Box>
      ) : null}
      {hasError && !isPluginOutput ? (
        <ErrorSection
          as="section"
          aria-label={translate({
            id: "SlfejT" /* Error */,
          })}
        >
          <ErrorRow>
            <ErrorHeading>
              <AlertCircleIcon size="4" />
              <Trans id="SlfejT" /* Error */ />
            </ErrorHeading>
            <CopyContentButton data-element-id="tool-call-error-copy-button" content={resultText} />
          </ErrorRow>
          <Text
            as="pre"
            tone="dangerSoft"
            wrapText="keepAndWrap"
            scale="xs"
            padding="4"
            fill="grayFaint"
            leading="relaxed"
            mono
            scroll="auto"
            maxHeight="64"
            className="dark:bg-gray-900/50"
          >
            {resultText}
          </Text>
        </ErrorSection>
      ) : null}
    </Stack>
  );
}
