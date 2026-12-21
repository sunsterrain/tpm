import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { MemoryCommandRuntimeSection5 } from "../MessageContent.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { getMemoryTitleAndDescription } from "../agents/MemoryCommandRuntime.jsx";
import { MEMORY_COMMAND_FUNCTION_ID } from "../agents/MemoryCommandRuntime.jsx";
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
import { SemiboldText } from "../components/text/Text.jsx";
import { ToolUseDetailsButton } from "../components/buttons/ToolUseDetailsButton.jsx";
import { ToolUseErrorButton } from "../components/buttons/ToolUseErrorButton.jsx";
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
      (value2) =>
        "mcp" === value2.implementationType ||
        "mcp_http" === value2.implementationType,
    ),
    value3 = (() => {
      let tryParseJsonResult =
        tryParseJson(toolCall?.function?.arguments) || {};
      switch (
        toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID
          ? tryParseJsonResult.command
          : null
      ) {
        case MemoryCommandRuntimeSection5.c.HELP:
          return {
            label: _({
              id: "SYN37y",
            }),
          };
        case MemoryCommandRuntimeSection5.c.SEARCH:
          return {
            label: _({
              id: "mv_PQi",
            }),
            detail: tryParseJsonResult.query,
          };
        case MemoryCommandRuntimeSection5.c.READ:
          return {
            label: _({
              id: "cnYVYR",
            }),
            detail:
              tryParseJsonResult.from && tryParseJsonResult.to
                ? `${tryParseJsonResult.from}–${tryParseJsonResult.to}`
                : tryParseJsonResult.id,
          };
        case MemoryCommandRuntimeSection5.c.EDIT:
          return {
            label: _({
              id: "rcEKhP",
            }),
          };
        case MemoryCommandRuntimeSection5.c.ADD: {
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
        case MemoryCommandRuntimeSection5.c.DELETE:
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
    detail = value3
      ? value3.detail
      : tryParseJsonResult2?.[EXPLANATION_ARG_KEY] || value;
  !value3 &&
    "string" == typeof task_description &&
    task_description.trim() &&
    (detail = task_description.trim());
  return (
    <div
      className="flex items-center justify-start gap-2 w-full"
      key={toolCall.id}
    >
      <div className="w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden">
        <PluginIcon size="extra-small" plugin={plugin} />
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full flex items-center justify-start gap-2">
        {value3 ? (
          <span className="font-semibold flex-none">{value3.label}</span>
        ) : matches ? (
          <SemiboldText>{plugin.title}</SemiboldText>
        ) : (
          <ToolUseDetailsButton onClick={onToolCallClick}>
            <SemiboldText>
              {plugin?.title || toolCall.function?.name}
            </SemiboldText>
            {items?.length > 1 && found ? (
              <span className="ms-1">{found.name}</span>
            ) : found2 ? (
              <span className="ms-1">
                {toolCall.annotations?.title || toolCall.function.name}
              </span>
            ) : null}
          </ToolUseDetailsButton>
        )}
        {hasError ? (
          <ToolUseErrorButton
            type="button"
            onClick={onToolCallClick}
            aria-label={_({
              id: "8KfdG4",
            })}
            data-tooltip-id="global"
            data-tooltip-content={_({
              id: "oegfSO",
            })}
          >
            <AlertCircleIcon className="w-4 h-4" />
          </ToolUseErrorButton>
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
      </div>
    </div>
  );
}
