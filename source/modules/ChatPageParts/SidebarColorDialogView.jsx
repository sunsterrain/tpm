import { useSidebarColorHue2 } from "../ChatPage.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { zB as ChatUtilities_zB, hueToColor } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";
export function SidebarColorDialogView({
  open,
  setOpen
}) {
  let [sidebarColorHue2, setSidebarColorHue2] = useSidebarColorHue2(ChatUtilities_zB);
  return <Dialog_f data-element-id={"sidebar-color-dialog"} transparentBackdrop={true} open={open} setOpen={setOpen}>
      {[<div className={"font-semibold text-center"}>
          {[<Trans id={"nH-Dly"} />, <p className={"text-xs text-slate-500 dark:text-slate-400 font-normal"}>
              {<Trans id={"Rve2BH"} />}
            </p>]}
        </div>, <div className={"my-4 flex items-center justify-center"}>
          {<HuePicker color={hueToColor({
        hue: sidebarColorHue2,
        level: 20,
        format: "object"
      })} onChange={e => {
        setSidebarColorHue2(e.hsl.h);
      }} />}
        </div>, <div className={"font-semibold  text-center"}>
          {<button data-element-id={"sidebar-color-reset-button"} onClick={() => {
        setSidebarColorHue2(ChatUtilities_zB);
      }} className={"font-semibold text-blue-500 hover:underline"}>
              {<Trans id={"L-rMC9"} />}
            </button>}
        </div>]}
    </Dialog_f>;
}
