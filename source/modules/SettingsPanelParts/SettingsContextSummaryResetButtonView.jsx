import { LinguiReact, ApplicationConstantsApi } from "../SettingsPanel.jsx";
import * as React from "react";
export function SettingsContextSummaryResetButtonView({
  initialValues,
  onUpdate
}) {
  let {
      _: l
    } = (0, LinguiReact.z)(),
    [n, r] = (0, React.useState)(initialValues?.prompt || ApplicationConstantsApi.J);
  return <details>
      {[<summary className={"cursor-pointer text-sm text-blue-500 hover:underline"}>
          {<LinguiReact.O id={"JiIKww"} />}
        </summary>, <div className={"mt-2 w-full space-y-1"}>
          {[<div className={"text-sm space-x-1"}>
              {[<span>{<LinguiReact.O id={"p7xApR"} />}</span>, n !== ApplicationConstantsApi.J ? <button data-element-id={"settings-context-summary-reset-button"} onClick={() => {
          r(ApplicationConstantsApi.J), onUpdate("prompt", ApplicationConstantsApi.J);
        }} className={"text-blue-500 hover:underline text-xs"}>
                    {["(", <LinguiReact.O id={"L-rMC9"} />, ")"]}
                  </button> : null]}
            </div>, <textarea data-element-id={"settings-context-summary-prompt-textarea"} type={"text"} className={"disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"} value={n} onChange={e => {
        r(e.target.value), onUpdate("prompt", e.target.value);
      }} placeholder={l({
        id: "iHZkIX"
      })} />]}
        </div>]}
    </details>;
}
