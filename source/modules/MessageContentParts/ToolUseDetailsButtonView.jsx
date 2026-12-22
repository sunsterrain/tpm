import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import "../MessageContent.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import {
  getMemoryTitleAndDescription,
  MEMORY_COMMAND,
  MEMORY_COMMAND_FUNCTION_ID,
} from "../agents/MemoryCommandRuntime.jsx";
import { resolveAttachmentParameters } from "../plugins/AttachmentParameterUtilities.jsx";
import { tryParseJson, handleArgsToolInfo } from "../ChatUtilities.jsx";
import { describeAttachmentCommand } from "../attachments/AttachmentCommandRuntime.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { useAttachmentViewer } from "../chat/AttachmentAndImageViewer.jsx";
import {
  ATTACHMENT_CMD_TYPE,
  EXPLANATION_ARG_KEY,
} from "../state/ApplicationConstants.jsx";
import { useLingui } from "@lingui/react";
import { Row } from "../components/ui/Row.jsx";
import { IconTile } from "../components/common/IconTile.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ToolUseDetailsButtonView({
  toolCall,
  onToolCallClick,
  lookupPluginByCallParam,
  hasError = false,
}) {
  let { _: _ } = useLingui(),
    plugin = lookupPluginByCallParam?.(toolCall),
    matches = plugin?.id === ATTACHMENT_CMD_TYPE,
    { attachmentRegistry } = useAttachmentViewer(),
    items = plugin ? getPluginFunctions(plugin) : [],
    found = items.find((item) => item.id === toolCall.pluginFunctionID),
    value = (() => {
      let arguments2 = toolCall.function.arguments;
      if (matches)
        return describeAttachmentCommand({
          args: arguments2,
          attachmentRegistry,
        });
      let parameters = (found || items[0])?.openaiSpec?.parameters,
        tryParseJsonResult = tryParseJson(arguments2),
        attachmentParameters = resolveAttachmentParameters({
          parameters: parameters,
          params: tryParseJsonResult,
          attachmentRegistry,
        });
      return handleArgsToolInfo({
        args:
          attachmentParameters === tryParseJsonResult
            ? arguments2
            : JSON.stringify(attachmentParameters),
        toolInfo: plugin,
      });
    })(),
    found2 = items?.find(
      (item) =>
        item.implementationType === "mcp" ||
        item.implementationType === "mcp_http",
    ),
    value2 = (() => {
      let tryParseJsonResult =
        tryParseJson(toolCall?.function?.arguments) || {};
      switch (
        toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID
          ? tryParseJsonResult.command
          : null
      ) {
        case MEMORY_COMMAND.HELP:
          return {
            label: _({
              id: "SYN37y",
            }),
          };
        case MEMORY_COMMAND.SEARCH:
          return {
            label: _({
              id: "mv_PQi",
            }),
            detail: tryParseJsonResult.query,
          };
        case MEMORY_COMMAND.READ:
          return {
            label: _({
              id: "cnYVYR",
            }),
            detail:
              tryParseJsonResult.from && tryParseJsonResult.to
                ? `${tryParseJsonResult.from}–${tryParseJsonResult.to}`
                : tryParseJsonResult.id,
          };
        case MEMORY_COMMAND.EDIT:
          return {
            label: _({
              id: "rcEKhP",
            }),
          };
        case MEMORY_COMMAND.ADD: {
          let result = {
            label:
              {
                global: _({
                  id: "nwGbSn",
                }),
                agent: _({
                  id: "a4bpal",
                }),
                project: _({
                  id: "QfEW3D",
                }),
              }[tryParseJsonResult.scope] ||
              _({
                id: "cl49g5",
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
              id: "6P13ja",
            }),
          };
        default:
          return null;
      }
    })(),
    tryParseJsonResult2 = tryParseJson(toolCall.function.arguments),
    task_description = tryParseJsonResult2?.task_description,
    detail = value2
      ? value2.detail
      : tryParseJsonResult2?.[EXPLANATION_ARG_KEY] || value;
  !value2 &&
    typeof task_description == "string" &&
    task_description.trim() &&
    (detail = task_description.trim());
  return (
    <Row justify="start" gap="2" fullWidth key={toolCall.id}>
      <IconTile>
        <PluginIcon size="extra-small" plugin={plugin} />
      </IconTile>
      <Row
        textSize="xs"
        className="text-slate-600 dark:text-slate-400"
        truncate
        fullWidth
        justify="start"
        gap="2"
      >
        {value2 ? (
          <Text weight="semibold" className="flex-none">
            {value2.label}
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
          <button
            data-element-id="tool-use-error-button"
            type="button"
            onClick={onToolCallClick}
            aria-label={_({
              id: "8KfdG4",
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "oegfSO",
            })}
            className="shrink-0 text-red-500 hover:text-red-600 dark:text-red-400"
          >
            <AlertCircleIcon className="w-4 h-4" />
          </button>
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
      </Row>
    </Row>
  );
}
