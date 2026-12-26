import { tooltip } from "../../../../shared/ui/tooltip.js";
import { AlertCircleIcon } from "../../../../shared/icons/AlertCircleIcon.jsx";
import { PluginIcon } from "../../../plugins/PluginIcon.jsx";
import { getMemoryTitleAndDescription } from "../../../agents/memoryCommandRuntimeHelpers.js";
import {
  MEMORY_COMMAND,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../../../agents/MemoryCommandRuntime.js";
import { resolveAttachmentParameters } from "../../../plugins/AttachmentParameterUtilities.js";
import { formatToolArguments } from "../../../plugins/pluginExecution.js";
import { tryParseJson } from "../../../../shared/utils/data.js";
import { describeAttachmentCommand } from "../../../attachments/AttachmentCommandRuntime.js";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.js";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.jsx";
import { EXPLANATION_ARG_KEY } from "../../../../shared/constants/ApplicationConstants.js";
import { ATTACHMENT_CMD_TYPE } from "../../../attachments/attachmentsPlugin.js";
import { useLingui } from "@lingui/react";
import { Row } from "../../../../shared/ui/Row.jsx";
import { IconTile } from "../../../../shared/ui/common/IconTile.jsx";
import { Text } from "../../../../shared/ui/Text.jsx";
import { ToolCallSummaryRow } from "../../../../shared/ui/layout/ToolCallSummaryRow.jsx";
import { ToolUseErrorButton } from "./ToolUseErrorButton.jsx";

function describeCommand({
  toolCall,
  plugin,
  pluginFunction,
  isAttachmentCommand,
  attachmentRegistry,
}) {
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

function getMemoryCommandDetails(toolCall, _) {
  const parsedJson = tryParseJson(toolCall?.function?.arguments) || {};
  switch (toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID ? parsedJson.command : null) {
    case MEMORY_COMMAND.HELP:
      return {
        label: _({
          id: "SYN37y" /* Reading memory instructions */,
        }),
      };
    case MEMORY_COMMAND.SEARCH:
      return {
        label: _({
          id: "mv_PQi" /* Searching saved memories */,
        }),
        detail: parsedJson.query,
      };
    case MEMORY_COMMAND.READ:
      return {
        label: _({
          id: "cnYVYR" /* Reading memory details */,
        }),
        detail:
          parsedJson.from && parsedJson.to ? `${parsedJson.from}–${parsedJson.to}` : parsedJson.id,
      };
    case MEMORY_COMMAND.EDIT:
      return {
        label: _({
          id: "rcEKhP" /* Editing memory details */,
        }),
      };
    case MEMORY_COMMAND.ADD: {
      const result = {
        label:
          {
            global: _({
              id: "nwGbSn" /* Saving to global memory */,
            }),
            agent: _({
              id: "a4bpal" /* Saving to agent memory */,
            }),
            project: _({
              id: "QfEW3D" /* Saving to project memory */,
            }),
          }[parsedJson.scope] ||
          _({
            id: "cl49g5" /* Saving to memory */,
          }),
      };
      try {
        result.detail = getMemoryTitleAndDescription(parsedJson).title;
      } catch {}
      return result;
    }
    case MEMORY_COMMAND.DELETE:
      return {
        label: _({
          id: "6P13ja" /* Removing saved memory */,
        }),
      };
    default:
      return null;
  }
}

export function ToolCallSummary({
  toolCall,
  onToolCallClick,
  lookupPluginByCallParam,
  hasError = false,
}) {
  const { _ } = useLingui();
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
  const memoryCommandDetails = getMemoryCommandDetails(toolCall, _);
  const parsedJson = tryParseJson(toolCall.function.arguments);
  const task_description = parsedJson?.task_description;
  let detail = memoryCommandDetails
    ? memoryCommandDetails.detail
    : parsedJson?.[EXPLANATION_ARG_KEY] || commandDescription;
  if (!memoryCommandDetails && typeof task_description == "string" && task_description.trim()) {
    detail = task_description.trim();
  }
  return (
    <Row justify="start" gap="2" fullWidth key={toolCall.id}>
      <IconTile>
        <PluginIcon size="extra-small" plugin={plugin} />
      </IconTile>
      <ToolCallSummaryRow>
        {memoryCommandDetails ? (
          <Text weight="semibold" fixedSize>
            {memoryCommandDetails.label}
          </Text>
        ) : isAttachmentCommand ? (
          <Text weight="semibold">{plugin.title}</Text>
        ) : (
          <button
            data-element-id="tool-use-details-button"
            onClick={onToolCallClick}
            className="hover:underline cursor-pointer"
          >
            <Text weight="semibold">{plugin?.title || toolCall.function?.name}</Text>
            {pluginFunctions?.length > 1 && pluginFunction ? (
              <span className="ms-1">{pluginFunction.name}</span>
            ) : mcpFunction ? (
              <span className="ms-1">{toolCall.annotations?.title || toolCall.function.name}</span>
            ) : null}
          </button>
        )}
        {hasError ? (
          <ToolUseErrorButton
            data-element-id="tool-use-error-button"
            type="button"
            onClick={onToolCallClick}
            aria-label={_({
              id: "8KfdG4" /* View tool error */,
            })}
            {...tooltip(
              _({
                id: "oegfSO" /* Tool call failed */,
              }),
            )}
          >
            <AlertCircleIcon className="w-4 h-4" />
          </ToolUseErrorButton>
        ) : null}
        {detail ? (
          <Text
            style={{
              fontFeatureSettings: "tnum",
              fontVariantNumeric: "tabular-nums",
            }}
            italic
            truncate
          >
            {detail}
          </Text>
        ) : null}
      </ToolCallSummaryRow>
    </Row>
  );
}
