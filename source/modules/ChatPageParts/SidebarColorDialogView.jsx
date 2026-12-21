import { useSidebarColorHue2, ChatUtilitiesApi, DialogApi, Translation, ReactColor } from "../ChatPage.jsx";
export function SidebarColorDialogView({
  open,
  setOpen
}) {
  let [sidebarColorHue2, setSidebarColorHue2] = useSidebarColorHue2(ChatUtilitiesApi.zB);
  return <DialogApi.f data-element-id={"sidebar-color-dialog"} transparentBackdrop={true} open={open} setOpen={setOpen}>
      {[<div className={"font-semibold text-center"}>
          {[<Translation.O id={"nH-Dly"} />, <p className={"text-xs text-slate-500 dark:text-slate-400 font-normal"}>
              {<Translation.O id={"Rve2BH"} />}
            </p>]}
        </div>, <div className={"my-4 flex items-center justify-center"}>
          {<ReactColor.default color={(0, ChatUtilitiesApi.hueToColor)({
        hue: sidebarColorHue2,
        level: 20,
        format: "object"
      })} onChange={e => {
        setSidebarColorHue2(e.hsl.h);
      }} />}
        </div>, <div className={"font-semibold  text-center"}>
          {<button data-element-id={"sidebar-color-reset-button"} onClick={() => {
        setSidebarColorHue2(ChatUtilitiesApi.zB);
      }} className={"font-semibold text-blue-500 hover:underline"}>
              {<Translation.O id={"L-rMC9"} />}
            </button>}
        </div>]}
    </DialogApi.f>;
}
