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
export function ToolUseDetailsButtonView({
  toolCall,
  onToolCallClick,
  lookupPluginByCallParam,
  hasError = false,
}) {
  let { _: l } = useLingui(),
    r = lookupPluginByCallParam?.(toolCall),
    o = r?.id === ATTACHMENT_CMD_TYPE,
    { attachmentRegistry } = useAttachmentViewer(),
    c = r ? getPluginFunctions(r) : [],
    u = c.find((t) => t.id === toolCall.pluginFunctionID),
    x = (() => {
      let t = toolCall.function.arguments;
      if (o)
        return describeAttachmentCommand({
          args: t,
          attachmentRegistry,
        });
      let n = (u || c[0])?.openaiSpec?.parameters,
        s = tryParseJson(t),
        a = resolveAttachmentParameters({
          parameters: n,
          params: s,
          attachmentRegistry,
        });
      return handleArgsToolInfo({
        args: a === s ? t : JSON.stringify(a),
        toolInfo: r,
      });
    })(),
    p = c?.find(
      (e) =>
        "mcp" === e.implementationType || "mcp_http" === e.implementationType,
    ),
    h = (() => {
      let t = tryParseJson(toolCall?.function?.arguments) || {};
      switch (
        toolCall?.function?.name === MEMORY_COMMAND_FUNCTION_ID
          ? t.command
          : null
      ) {
        case MemoryCommandRuntimeSection5.c.HELP:
          return {
            label: l({
              id: "SYN37y",
            }),
          };
        case MemoryCommandRuntimeSection5.c.SEARCH:
          return {
            label: l({
              id: "mv_PQi",
            }),
            detail: t.query,
          };
        case MemoryCommandRuntimeSection5.c.READ:
          return {
            label: l({
              id: "cnYVYR",
            }),
            detail: t.from && t.to ? `${t.from}–${t.to}` : t.id,
          };
        case MemoryCommandRuntimeSection5.c.EDIT:
          return {
            label: l({
              id: "rcEKhP",
            }),
          };
        case MemoryCommandRuntimeSection5.c.ADD: {
          let e = {
            label:
              {
                global: l({
                  id: "nwGbSn",
                }),
                agent: l({
                  id: "a4bpal",
                }),
                project: l({
                  id: "QfEW3D",
                }),
              }[t.scope] ||
              l({
                id: "cl49g5",
              }),
          };
          try {
            e.detail = getMemoryTitleAndDescription(t).title;
          } catch {}
          return e;
        }
        case MemoryCommandRuntimeSection5.c.DELETE:
          return {
            label: l({
              id: "6P13ja",
            }),
          };
        default:
          return null;
      }
    })(),
    f = tryParseJson(toolCall.function.arguments),
    g = f?.task_description,
    y = h ? h.detail : f?.[EXPLANATION_ARG_KEY] || x;
  !h && "string" == typeof g && g.trim() && (y = g.trim());
  return (
    <div
      className="flex items-center justify-start gap-2 w-full"
      key={toolCall.id}
    >
      <div className="w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden">
        <PluginIcon size="extra-small" plugin={r} />
      </div>
      <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full flex items-center justify-start gap-2">
        {h ? (
          <span className="font-semibold flex-none">{h.label}</span>
        ) : o ? (
          <span className="font-semibold">{r.title}</span>
        ) : (
          <button
            data-element-id="tool-use-details-button"
            onClick={onToolCallClick}
            className="hover:underline cursor-pointer"
          >
            <span className="font-semibold">
              {r?.title || toolCall.function?.name}
            </span>
            {c?.length > 1 && u ? (
              <span className="ms-1">{u.name}</span>
            ) : p ? (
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
            aria-label={l({
              id: "8KfdG4",
            })}
            data-tooltip-id="global"
            data-tooltip-content={l({
              id: "oegfSO",
            })}
            className="shrink-0 text-red-500 hover:text-red-600 dark:text-red-400"
          >
            <AlertCircleIcon className="w-4 h-4" />
          </button>
        ) : null}
        {y ? (
          <span
            style={{
              fontFeatureSettings: "tnum",
              fontVariantNumeric: "tabular-nums",
            }}
            className="italic truncate"
          >
            {y}
          </span>
        ) : null}
      </div>
    </div>
  );
}
