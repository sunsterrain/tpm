import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { ToolboxSection6 } from "../ChatPage.jsx";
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
import * as ReactJsxRuntime from "react/jsx-runtime";
import { InputLanguageView } from "./InputLanguageView.jsx";
export function ToolCallDetails({
  toolCall,
  lookupPluginByCallParam,
  getToolResultMessage,
}) {
  let a,
    { i18n, _: i } = useLingui();
  if (!toolCall) return null;
  let r = lookupPluginByCallParam?.(toolCall),
    l = r
      ? getPluginFunctions(r).find((t) => t.id === toolCall.pluginFunctionID)
      : null,
    o = getToolResultMessage?.(toolCall),
    d = o?.format === "error",
    c = o?.toolExecution?.startedAt,
    u = o?.toolExecution?.finishedAt,
    m = Number.isFinite(c) && Number.isFinite(u) && u >= c,
    x = m
      ? i18n.number((u - c) / 1e3, {
          maximumFractionDigits: 3,
        })
      : null,
    p = getMessageText(o?.content),
    f = [TM_PLUGIN_OUTPUT_TYPE, PLUGIN_OUTPUT_TYPE].some((e) =>
      (p || "").startsWith(`<${e}`),
    ),
    b = f
      ? (o?.pluginResponse?.files || []).filter(
          (e) => e?.type === ATTACHMENT_REF_TYPE && e.id,
        )
      : [],
    j = b.length > 0,
    v = toolCall.function?.arguments || "{}",
    w = tryParseJson(v),
    y =
      r?.uuid === ToolboxSection6.f.uuid
        ? {
            toolbox_run_js: "javascript",
            toolbox_run_python: "python",
          }[toolCall.function?.name]
        : null,
    k = (e) => {
      let t = tryParseJson(e);
      return null != t ? JSON.stringify(t, null, 2) : e;
    },
    N = k(v),
    C = d
      ? p ||
        JSON.stringify(o.content, null, 2) ||
        i({
          id: "OvFVjH",
        })
      : "",
    _ = !d && !f && !!p,
    O = toolCall.annotations?.title || l?.name || toolCall.function?.name,
    S =
      "overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700",
    L =
      "flex items-center justify-between gap-3 px-4 py-2 border-b border-gray-200 dark:border-gray-700",
    M =
      "p-4 text-xs leading-relaxed font-mono whitespace-pre-wrap break-words max-h-64 overflow-auto bg-gray-50 dark:bg-gray-900/50";
  return (
    <div className="space-y-5 min-w-0">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex shrink-0 items-center text-slate-500 dark:text-slate-400">
            <PluginIcon size="medium" plugin={r} />
          </span>
          <div className="min-w-0">
            <h3 className="break-words text-base leading-5 font-medium text-gray-900 dark:text-white">
              {r?.title ||
                O ||
                i({
                  id: "rao7kk",
                })}
            </h3>
            {toolCall.function?.name ? (
              <code className="mt-0.5 block break-all text-xs leading-4 text-slate-500 dark:text-slate-400">
                {toolCall.function.name}
              </code>
            ) : null}
          </div>
        </div>
        <span
          className={`ms-auto inline-flex h-6 shrink-0 items-center gap-1 text-xs ${d ? "text-red-600 dark:text-red-400" : "text-slate-500 dark:text-slate-400"}`}
        >
          {d ? (
            <AlertCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : o ? (
            <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : null}
          {d ? (
            <Trans id="7Bj3x9" />
          ) : o ? (
            <Trans id="qqWcBV" />
          ) : (
            <Trans id="UbRKMZ" />
          )}
          {m ? (
            <ReactJsxRuntime.Fragment>
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-slate-500"
              >
                ·
              </span>
              <span
                className="tabular-nums text-slate-500 dark:text-slate-400"
                data-tooltip-id="global"
                data-tooltip-content={i({
                  id: "ZBRgS8",
                })}
              >
                <span className="sr-only">
                  <Trans id="ZBRgS8" />
                  {":"}{" "}
                </span>
                {x}s
              </span>
            </ReactJsxRuntime.Fragment>
          ) : null}
        </span>
      </header>
      <section
        className={S}
        aria-label={i({
          id: "XU5AOg",
        })}
      >
        <div className={L}>
          <h4 className="text-sm font-medium">
            <Trans id="XU5AOg" />
          </h4>
          <CopyContentButton
            data-element-id="tool-call-input-copy-button"
            content={N}
          />
        </div>
        {y && "string" == typeof w?.code ? (
          <InputLanguageView input={w} language={y} />
        ) : (
          <pre className={M}>{N}</pre>
        )}
      </section>
      {!f || j ? (
        <section
          className={S}
          aria-label={i({
            id: "gh06VD",
          })}
        >
          <div className={L}>
            <h4 className="text-sm font-medium">
              <Trans id="gh06VD" />
            </h4>
            {_ ? (
              <CopyContentButton
                data-element-id="tool-call-output-copy-button"
                content={p}
              />
            ) : null}
          </div>
          {(d ? (a = <Trans id="bj7dDK" />) : o || (a = <Trans id="Du-Agp" />),
          a) ? (
            <p className="px-4 py-4 text-xs text-gray-500 dark:text-gray-400">
              {a}
            </p>
          ) : j ? (
            <div className="p-4 space-y-3 max-h-80 overflow-auto">
              {b.map((e) => (
                <BlockView block={e} key={e.id} />
              ))}
            </div>
          ) : Array.isArray(o.content) ? (
            <div className="p-4 space-y-3 max-h-80 overflow-auto">
              {o.content.map((e, t) => (
                <BlockView block={e} key={t} />
              ))}
            </div>
          ) : p ? (
            <pre className={M}>{k(p)}</pre>
          ) : (
            <p className="p-4 text-xs text-gray-500">
              <Trans id="3wtgHN" />
            </p>
          )}
        </section>
      ) : null}
      {d && !f ? (
        <section
          className="overflow-hidden rounded-xl border border-red-200 dark:border-red-900"
          aria-label={i({
            id: "SlfejT",
          })}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30">
            <h4 className="flex items-center gap-2 text-sm font-medium text-red-600 dark:text-red-400">
              <AlertCircleIcon className="w-4 h-4" />
              <Trans id="SlfejT" />
            </h4>
            <CopyContentButton
              data-element-id="tool-call-error-copy-button"
              content={C}
            />
          </div>
          <pre className={`${M} text-red-700 dark:text-red-300`}>{C}</pre>
        </section>
      ) : null}
    </div>
  );
}
