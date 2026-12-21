import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { GlobeIcon } from "../icons/GlobeIcon.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Dialog_f } from "../Dialog.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { formatDistanceToNow } from "date-fns";
import { UserCharactersHook_f } from "./UserCharactersHook.jsx";
import * as React from "react";
import { LocalState_f } from "../LocalState.jsx";
import { MemoryCommandRuntimeApi as MemoryCommandRuntimeApiImport } from "./MemoryCommandRuntime.jsx";
import { i as MemoryCommandRuntime_i } from "./MemoryCommandRuntime.jsx";
import { ExamplesFolderLocalization_b } from "../chat/ExamplesFolderLocalization.jsx";
function WidthHeightView({
  className = "",
  width = "18px",
  height = "18px",
  ...r
}) {
  return <svg className={className} width={width} height={height} viewBox={"0 0 18 18"} xmlns={"http://www.w3.org/2000/svg"} {...r}>
      {<g fill={"currentColor"}>
          {[<path d={"M2.5,7.75H1V3.75c0-.965,.785-1.75,1.75-1.75h3.797c.505,0,.986,.218,1.318,.599l2.324,2.657-1.129,.987-2.325-2.658c-.048-.055-.116-.085-.188-.085H2.75c-.138,0-.25,.112-.25,.25V7.75Z"} fill={"currentColor"} />, <path d={"M14.25,16H3.75c-1.517,0-2.75-1.233-2.75-2.75V7.75c0-1.517,1.233-2.75,2.75-2.75H14.25c1.517,0,2.75,1.233,2.75,2.75v5.5c0,1.517-1.233,2.75-2.75,2.75Z"} fill={"currentColor"} />]}
        </g>}
    </svg>;
}
MemoryCommandRuntimeApiImport;
let useFolderList = LocalState_f("useFolderList"),
  m = {
    global: {
      Icon: GlobeIcon,
      className: "bg-green-50 text-green-500 dark:bg-green-500/10"
    },
    agent: {
      Icon: ChatbotIcon,
      className: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400"
    },
    project: {
      Icon: WidthHeightView,
      className: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
    }
  };
function MemoryDetailDialog_f({
  memory,
  open,
  setOpen
}) {
  let u = React.useMemo(() => MemoryCommandRuntime_i(memory), [memory]),
    [g] = UserCharactersHook_f(null),
    [folderList] = useFolderList([]),
    w = ChatRuntimeContext_s(),
    b = w?.serverHostConfig?.systemCharacters || [],
    j = (e => {
      if (!e) return "";
      let date = new Date(e);
      return Number.isNaN(date.getTime()) ? "" : formatDistanceToNow(date, {
        addSuffix: true
      });
    })(memory?.updatedAt),
    k = m[memory?.scope] || m.global,
    _Viewv = k.Icon,
    y = "";
  if (memory?.scope === "global") y = i18n._({
    id: "2GT3Hf"
  });else if (memory?.scope === "agent") {
    let t = [...(g || []), ...b].find(t => t?.id === memory.entityID);
    y = t?.title || t?.id || i18n._({
      id: "Ef7StM"
    });
  } else if (memory?.scope === "project") {
    let t = (folderList || []).find(t => t?.id === memory.entityID);
    y = ExamplesFolderLocalization_b(t) || t?.id || i18n._({
      id: "Ef7StM"
    });
  }
  return <Dialog_f data-element-id={"memory-detail-dialog"} open={open} setOpen={setOpen} wide={true}>
        {[<div className={"flex items-start gap-3"}>
            {[<div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${k.className}`}>
                {<_Viewv className={"h-5 w-5"} aria-hidden={"true"} />}
              </div>, <div className={"min-w-0 flex-1"}>
                {[<h3 className={"text-lg font-semibold leading-snug text-slate-900 dark:text-white"}>
                    {u.title}
                  </h3>, <div className={"mt-2 flex flex-wrap items-center gap-x-2 gap-y-1"}>
                    {[y ? <span className={"max-w-full truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300"}>
                          {y}
                        </span> : null, j ? <span className={"text-xs text-slate-500 dark:text-slate-400"}>
                          {<Trans id={"arb7Bd"} values={{
              updatedLabel: j
            }} />}
                        </span> : null]}
                  </div>]}
              </div>]}
          </div>, <div className={"custom-scrollbar mt-4 max-h-[50vh] overflow-y-auto rounded-xl bg-slate-50 px-4 py-3 dark:bg-white/5"}>
            {memory ? <p className={"whitespace-pre-line text-sm leading-relaxed text-slate-800 dark:text-slate-200"}>
                {memory.detail}
              </p> : null}
          </div>]}
      </Dialog_f>;
}
export { WidthHeightView };
export { MemoryDetailDialog_f };
