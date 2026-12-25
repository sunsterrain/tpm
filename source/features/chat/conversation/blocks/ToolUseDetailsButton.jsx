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
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.jsx";
import { useAttachmentViewer } from "../../../attachments/AttachmentAndImageViewer.jsx";
import {
  ATTACHMENT_CMD_TYPE,
  EXPLANATION_ARG_KEY,
} from "../../../../shared/constants/ApplicationConstants.js";
import { useLingui } from "@lingui/react";
import { Row } from "../../../../shared/ui/Row.jsx";
import { IconTile } from "../../../../shared/ui/common/IconTile.jsx";
import { Text } from "../../../../shared/ui/Text.jsx";
import { ToolCallSummaryRow } from "../../../../shared/ui/layout/ToolCallSummaryRow.jsx";
import { ToolUseErrorButton } from "./ToolUseErrorButton.jsx";

export function ToolUseDetailsButton({
  toolCall,
  onToolCallClick,
  lookupPluginByCallParam,
  hasError = false,
}) {
  const { _ } = useLingui();
  const plugin = lookupPluginByCallParam?.(toolCall);
  const matches = plugin?.id === ATTACHMENT_CMD_TYPE;
  const { attachmentRegistry } = useAttachmentViewer();
  const items = plugin ? getPluginFunctions(plugin) : [];
  const found = items.find((item) => item.id === toolCall.pluginFunctionID);
  const commandDescription = (() => {
    const arguments2 = toolCall.function.arguments;
    if (matches)
      return describeAttachmentCommand({
        args: arguments2,
        attachmentRegistry,
      });
    const parameters = (found || items[0])?.openaiSpec?.parameters;
    const tryParseJsonResult = tryParseJson(arguments2);
    const attachmentParameters = resolveAttachmentParameters({
      parameters,
      params: tryParseJsonResult,
      attachmentRegistry,
    });
    return formatToolArguments({
      args:
        attachmentParameters === tryParseJsonResult
          ? arguments2
          : JSON.stringify(attachmentParameters),
      toolInfo: plugin,
    });
  })();
  const found2 = items?.find(
    (item) =>
      item.implementationType === "mcp" ||
      item.implementationType === "mcp_http",
  );
  const taskDetails = (() => {
    const tryParseJsonResult =
      tryParseJson(toolCall?.function?.arguments) || {};
    switch (
      toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID
        ? tryParseJsonResult.command
        : null
    ) {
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
          detail: tryParseJsonResult.query,
        };
      case MEMORY_COMMAND.READ:
        return {
          label: _({
            id: "cnYVYR" /* Reading memory details */,
          }),
          detail:
            tryParseJsonResult.from && tryParseJsonResult.to
              ? `${tryParseJsonResult.from}–${tryParseJsonResult.to}`
              : tryParseJsonResult.id,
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
            }[tryParseJsonResult.scope] ||
            _({
              id: "cl49g5" /* Saving to memory */,
            }),
        };
        try {
          result.detail =
            getMemoryTitleAndDescription(tryParseJsonResult).title;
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
  })();
  const tryParseJsonResult = tryParseJson(toolCall.function.arguments);
  const task_description = tryParseJsonResult?.task_description;
  let detail = taskDetails
    ? taskDetails.detail
    : tryParseJsonResult?.[EXPLANATION_ARG_KEY] || commandDescription;
  if (
    !taskDetails &&
    typeof task_description == "string" &&
    task_description.trim()
  ) {
    detail = task_description.trim();
  }
  return (
    <Row justify="start" gap="2" fullWidth key={toolCall.id}>
      <IconTile>
        <PluginIcon size="extra-small" plugin={plugin} />
      </IconTile>
      <ToolCallSummaryRow>
        {taskDetails ? (
          <Text weight="semibold" fixedSize>
            {taskDetails.label}
          </Text>
        ) : matches ? (
          <Text weight="semibold">{plugin.title}</Text>
        ) : (
          <button
            data-element-id="tool-use-details-button"
            onClick={onToolCallClick}
            className="hover:underline cursor-pointer"
          >
            <Text weight="semibold">
              {plugin?.title || toolCall.function?.name}
            </Text>
            {items?.length > 1 && found ? (
              <span className="ms-1">{found.name}</span>
            ) : found2 ? (
              <span className="ms-1">
                {toolCall.annotations?.title || toolCall.function.name}
              </span>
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
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "oegfSO" /* Tool call failed */,
            })}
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
