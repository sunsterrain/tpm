import type { ComponentProps, Key } from "react";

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

import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { TOOLBOX_PLUGIN } from "../../plugins/Toolbox.ts";
import { ToolResultScrollArea } from "../ui/ToolResultScrollArea.tsx";

import type { ContentPart, Message } from "../../../shared/types";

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
      <p className="px-4 py-4 text-xs text-gray-500 dark:text-gray-400">
        {hasError ? (
          <Trans id="No output. See error details below." />
        ) : (
          <Trans id="Waiting for tool output…" />
        )}
      </p>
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
    <p className="p-4 text-xs text-gray-500">
      <Trans id="No output returned." />
    </p>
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
      translate("Tool execution failed")
    : "";
  const hasTextOutput = !hasError && !isPluginOutput && !!messageText;
  const title = toolCall.annotations?.title || pluginFunction?.name || toolCall.function?.name;
  const sectionClassName = "overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700";
  const containerClassName =
    "flex items-center justify-between gap-3 px-4 py-2 border-b border-gray-200 dark:border-gray-700";
  const codeClassName =
    "p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words max-h-64 overflow-auto bg-gray-50 dark:bg-gray-900/50";
  return (
    <div className="space-y-5 min-w-0">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center min-w-0 flex-1 gap-3">
          <span className="flex items-center text-slate-500 dark:text-slate-400 shrink-0">
            <PluginIcon size="medium" plugin={plugin} />
          </span>
          <div className="min-w-0">
            <h3 className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white">
              {plugin?.title || title || translate("Unknown tool")}
            </h3>
            {toolCall.function?.name ? (
              <code className="text-slate-500 dark:text-slate-400 text-xs block mt-0.5 break-all leading-4">
                {toolCall.function.name}
              </code>
            ) : null}
          </div>
        </div>
        <span
          className={`text-xs inline-flex gap-1 shrink-0 ms-auto h-6 items-center ${hasError ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}
        >
          {hasError ? (
            <AlertCircleIcon className="w-3.5 h-3.5" aria-hidden="true" />
          ) : toolResultMessage ? (
            <CheckIcon className="w-3.5 h-3.5" aria-hidden="true" />
          ) : null}
          {hasError ? (
            <Trans id="Failed" />
          ) : toolResultMessage ? (
            <Trans id="Completed" />
          ) : (
            <Trans id="Pending" />
          )}
          {hasDuration ? (
            <>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                ·
              </span>
              <span
                className="tabular-nums text-slate-500 dark:text-slate-400"
                {...tooltip(translate("Execution time"))}
              >
                <ScreenReaderText>
                  <Trans id="Execution time" />
                  {":"}{" "}
                </ScreenReaderText>
                {durationSeconds}s
              </span>
            </>
          ) : null}
        </span>
      </header>
      <section
        className="border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden border"
        aria-label={translate("Input")}
      >
        <div className="flex items-center border-gray-200 dark:border-gray-700 justify-between gap-3 px-4 py-2 border-b">
          <h4 className="text-sm font-medium">
            <Trans id="Input" />
          </h4>
          <CopyContentButton data-element-id="tool-call-input-copy-button" content={json} />
        </div>
        {language && typeof input?.code == "string" ? (
          <ToolboxInputDetails input={input} language={language} />
        ) : (
          <pre className="whitespace-pre-wrap break-words text-xs p-4 bg-gray-50 leading-relaxed font-mono overflow-auto max-h-64 dark:bg-gray-900/50">
            {json}
          </pre>
        )}
      </section>
      {!isPluginOutput || hasFiles ? (
        <section
          className="border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden border"
          aria-label={translate("Output")}
        >
          <div className="flex items-center border-gray-200 dark:border-gray-700 justify-between gap-3 px-4 py-2 border-b">
            <h4 className="text-sm font-medium">
              <Trans id="Output" />
            </h4>
            {hasTextOutput ? (
              <CopyContentButton
                data-element-id="tool-call-output-copy-button"
                content={messageText}
              />
            ) : null}
          </div>
          <ToolCallResultContent
            hasError={hasError}
            toolResultMessage={toolResultMessage}
            hasFiles={hasFiles}
            outputFiles={outputFiles}
            messageText={messageText}
            codeClassName={codeClassName}
            getJson={getJson}
          />
        </section>
      ) : null}
      {hasError && !isPluginOutput ? (
        <section
          className="overflow-hidden rounded-xl border border-red-200 dark:border-red-900"
          aria-label={translate("Error")}
        >
          <ErrorRow>
            <h4 className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="Error" />
            </h4>
            <CopyContentButton data-element-id="tool-call-error-copy-button" content={resultText} />
          </ErrorRow>
          <pre className="text-red-700 dark:text-red-300 whitespace-pre-wrap break-words text-xs p-4 bg-gray-50 leading-relaxed font-mono overflow-auto max-h-64 dark:bg-gray-900/50">
            {resultText}
          </pre>
        </section>
      ) : null}
    </div>
  );
}

function ErrorRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex justify-between items-center gap-3 px-4 py-2 border-b border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30"
      {...props}
    />
  );
}
