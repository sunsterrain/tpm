import type {
  PluginFunction,
  Translate,
  Attachment,
  Plugin,
  ToolCall,
} from "../../../../shared/types";
import { Button } from "../../../../shared/ui/Button.tsx";
import { tooltip } from "../../../../shared/ui/tooltip.ts";
import { AlertCircleIcon } from "../../../../shared/icons/AlertCircleIcon.tsx";
import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import { getMemoryTitleAndDescription } from "../../../agents/memoryCommandRuntimeHelpers.ts";
import {
  MEMORY_COMMAND,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../../../agents/MemoryCommandRuntime.ts";
import { resolveAttachmentParameters } from "../../../plugins/AttachmentParameterUtilities.ts";
import { formatToolArguments } from "../../../plugins/pluginExecution.ts";
import { tryParseJson } from "../../../../shared/utils/data.ts";
import { describeAttachmentCommand } from "../../../attachments/AttachmentCommandRuntime.ts";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.ts";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.tsx";
import { EXPLANATION_ARG_KEY } from "../../../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENT_CMD_TYPE } from "../../../attachments/attachmentsPlugin.ts";
import { useLingui } from "@lingui/react";

import { IconTile } from "../../../../shared/ui/common/IconTile.tsx";

import { ToolCallSummaryRow } from "../../../../shared/ui/layout/ToolCallSummaryRow.tsx";

import type { MouseEventHandler } from "react";

interface DescribeCommandInput {
  toolCall: ToolCall;
  plugin: Plugin;
  pluginFunction: PluginFunction | null | undefined;
  isAttachmentCommand: boolean;
  attachmentRegistry: Record<string, Attachment>;
}

function describeCommand({
  toolCall,
  plugin,
  pluginFunction,
  isAttachmentCommand,
  attachmentRegistry,
}: DescribeCommandInput) {
  const argumentsText = toolCall.function.arguments;
  if (isAttachmentCommand)
    return describeAttachmentCommand({
      args: argumentsText,
      attachmentRegistry,
    });
  const parameters = pluginFunction?.openaiSpec?.parameters;
  const parsedJson = tryParseJson(argumentsText);
  const attachmentParameters = resolveAttachmentParameters({
    parameters,
    params: parsedJson,
    attachmentRegistry,
  });
  return formatToolArguments({
    args:
      attachmentParameters === parsedJson ? argumentsText : JSON.stringify(attachmentParameters),
    toolInfo: plugin,
  });
}

function getMemoryCommandDetails(toolCall: ToolCall, _: Translate) {
  const parsedJson = tryParseJson(toolCall?.function?.arguments) || {};
  switch (toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID ? parsedJson.command : null) {
    case MEMORY_COMMAND.HELP:
      return {
        label: _("Reading memory instructions"),
      };
    case MEMORY_COMMAND.SEARCH:
      return {
        label: _("Searching saved memories"),
        detail: parsedJson.query,
      };
    case MEMORY_COMMAND.READ:
      return {
        label: _("Reading memory details"),
        detail:
          parsedJson.from && parsedJson.to ? `${parsedJson.from}–${parsedJson.to}` : parsedJson.id,
      };
    case MEMORY_COMMAND.EDIT:
      return {
        label: _("Editing memory details"),
      };
    case MEMORY_COMMAND.ADD: {
      const result: Record<string, any> = {
        label:
          (
            {
              global: _("Saving to global memory"),
              agent: _("Saving to agent memory"),
              project: _("Saving to project memory"),
            } as Record<string, any>
          )[parsedJson.scope] || _("Saving to memory"),
      };
      try {
        result.detail = getMemoryTitleAndDescription(parsedJson).title;
      } catch {}
      return result;
    }
    case MEMORY_COMMAND.DELETE:
      return {
        label: _("Removing saved memory"),
      };
    default:
      return null;
  }
}

interface ToolCallSummaryProps {
  toolCall: ToolCall;
  onToolCallClick?: MouseEventHandler<HTMLButtonElement>;
  lookupPluginByCallParam?: (toolCall: ToolCall) => any;
  hasError?: boolean;
}

export function ToolCallSummary({
  toolCall,
  onToolCallClick,
  lookupPluginByCallParam,
  hasError = false,
}: ToolCallSummaryProps) {
  const { _: translate } = useLingui();
  const plugin = lookupPluginByCallParam?.(toolCall);
  const isAttachmentCommand = plugin?.id === ATTACHMENT_CMD_TYPE;
  const { attachmentRegistry } = useAttachmentViewer();
  const pluginFunctions = plugin ? getPluginFunctions(plugin) : [];
  const pluginFunction = pluginFunctions.find((item) => item.id === toolCall.pluginFunctionID);
  const commandDescription = describeCommand({
    toolCall,
    plugin,
    pluginFunction: pluginFunction || pluginFunctions[0],
    isAttachmentCommand,
    attachmentRegistry,
  });
  const mcpFunction = pluginFunctions?.find(
    (item) => item.implementationType === "mcp" || item.implementationType === "mcp_http",
  );
  const memoryCommandDetails = getMemoryCommandDetails(toolCall, translate);
  const parsedJson = tryParseJson(toolCall.function.arguments);
  const task_description = parsedJson?.task_description;
  let detail = memoryCommandDetails
    ? memoryCommandDetails.detail
    : parsedJson?.[EXPLANATION_ARG_KEY] || commandDescription;
  if (!memoryCommandDetails && typeof task_description == "string" && task_description.trim()) {
    detail = task_description.trim();
  }
  return (
    <div className="flex items-center justify-start gap-2 w-full" key={toolCall.id}>
      <IconTile>
        <PluginIcon size="extra-small" plugin={plugin} />
      </IconTile>
      <ToolCallSummaryRow>
        {memoryCommandDetails ? (
          <span className="font-semibold flex-none">{memoryCommandDetails.label}</span>
        ) : isAttachmentCommand ? (
          <span className="font-semibold">{plugin.title}</span>
        ) : (
          <Button
            data-element-id="tool-use-details-button"
            onClick={onToolCallClick}
            className="cursor-pointer hover:underline"
          >
            <span className="font-semibold">{plugin?.title || toolCall.function?.name}</span>
            {pluginFunctions?.length > 1 && pluginFunction ? (
              <span className="ms-1">{pluginFunction.name}</span>
            ) : mcpFunction ? (
              <span className="ms-1">{toolCall.annotations?.title || toolCall.function.name}</span>
            ) : null}
          </Button>
        )}
        {hasError ? (
          <Button
            className="shrink-0 text-red-500 hover:text-red-600 dark:text-red-400"
            data-element-id="tool-use-error-button"
            type="button"
            onClick={onToolCallClick}
            aria-label={translate("View tool error")}
            {...tooltip(translate("Tool call failed"))}
          >
            <AlertCircleIcon className="w-4 h-4" />
          </Button>
        ) : null}
        {detail ? (
          <span
            style={{
              fontFeatureSettings: "tnum",
              fontVariantNumeric: "tabular-nums",
            }}
            className="italic truncate"
          >
            {detail}
          </span>
        ) : null}
      </ToolCallSummaryRow>
    </div>
  );
}
