import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { LinguiReact, ChatUtilitiesApi, AccountFormStylesApi, A, StyledTextareaApi, ThemedButtonApi, CheckIconApi, CloseIconApi } from "../Plugins.jsx";
import * as React from "react";
import { ParserOverridingErrorMessageView } from "./ParserOverridingErrorMessageView.jsx";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
export function PluginsMcpConfigExampleButtonView({
  details: details2 = {},
  setDetails,
  variables,
  disabled
}) {
  let {
      _: r
    } = (0, LinguiReact.z)(),
    [o, c] = (0, React.useState)(details2?.serverConfig ? JSON.stringify(details2.serverConfig, null, 2) : ""),
    u = (0, React.useCallback)(e => {
      let t = JSON.parse(e);
      if ("object" != typeof t) throw Error(r({
        id: "2fpb_E"
      }));
      if (!t.mcpServers) throw Error(r({
        id: "R3r8EV"
      }));
      if (1 !== Object.keys(t.mcpServers).length) throw Error(r({
        id: "zhuEOK"
      }));
      return t;
    }, [r]),
    x = (0, ChatUtilitiesApi.tryParseJson)(o),
    p = (0, React.useMemo)(() => {
      try {
        return u(o), true;
      } catch (error) {}
    }, [o, u]);
  return <div className={"space-y-4 p-4 rounded-xl border border-slate-200 dark:border-white/10"}>
      {[<div className={"space-y-2"}>
          {[<div>
              {[<label className={AccountFormStylesApi.P}>{[<LinguiReact.O id={"o1czPW"} />, " *"]}</label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                  {[<LinguiReact.O id={"ECF1fC"} />, " ", <LinguiReact.O id={"TJCWpw"} />, ":", " ", variables.length ? variables.map(e => <code className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.g, "mx-0.5")} key={e}>{`{${e}}`}</code>) : r({
            id: "DzGwzA"
          })]}
                </div>]}
            </div>, <button data-element-id={"plugins-mcp-config-example-button"} type={"button"} onClick={() => {
        o === A || (!o.length || window.confirm(r({
          id: "d_sOEJ"
        }))) && c(A);
      }} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "flex items-end ms-auto")} disabled={disabled}>
              {<LinguiReact.O id={"YWycwF"} />}
            </button>, <div>
              {[<StyledTextarea data-element-id={"plugins-mcp-config-textarea"} disabled={disabled} placeholder={A} className={"font-mono h-72"} autoComplete={"off"} value={o} onChange={e => c(e.target.value)} rows={5} />, <ParserOverridingErrorMessageView value={o} parser={u} />]}
            </div>]}
        </div>, (0, FastJsonStableStringify.default)(x) !== (0, FastJsonStableStringify.default)(details2?.serverConfig || "") ? <div className={"flex flex-wrap items-center gap-2"}>
            {[<ThemedButton data-element-id={"plugins-mcp-config-save-button"} onClick={() => {
        setDetails({
          serverConfig: x,
          id: Object.keys(x.mcpServers)[0]
        });
      }} type={"submit"} data-tooltip-id={"global"} data-tooltip-content={p ? "" : r({
        id: "JuQIKl"
      })} disabled={disabled || !p} className={"!text-sm"}>
                {[<CheckIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"tfDRzk"} />}</span>]}
              </ThemedButton>, <ThemedButton data-element-id={"plugins-mcp-config-discard-button"} theme={"light-slate"} onClick={() => {
        c(details2?.serverConfig ? JSON.stringify(details2?.serverConfig, null, 2) : "");
      }} disabled={disabled} className={"!text-sm"}>
                {[<CloseIcon className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"3EbjfR"} />}</span>]}
              </ThemedButton>]}
          </div> : null]}
    </div>;
}
