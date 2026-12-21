import { useSidebarColorHue2 } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";
export function SidebarColorDialogView({ open, setOpen }) {
  let [sidebarColorHue2, setSidebarColorHue2] = useSidebarColorHue2(
    DEFAULT_SIDEBAR_COLOR_HUE,
  );
  return (
    <AppDialog
      data-element-id="sidebar-color-dialog"
      transparentBackdrop={true}
      open={open}
      setOpen={setOpen}
    >
      <div className="font-semibold text-center">
        <Trans id="nH-Dly" />
        <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
          <Trans id="Rve2BH" />
        </p>
      </div>
      <div className="my-4 flex items-center justify-center">
        <HuePicker
          color={hueToColor({
            hue: sidebarColorHue2,
            level: 20,
            format: "object",
          })}
          onChange={(e) => {
            setSidebarColorHue2(e.hsl.h);
          }}
        />
      </div>
      <div className="font-semibold  text-center">
        <button
          data-element-id="sidebar-color-reset-button"
          onClick={() => {
            setSidebarColorHue2(DEFAULT_SIDEBAR_COLOR_HUE);
          }}
          className="font-semibold text-blue-500 hover:underline"
        >
          <Trans id="L-rMC9" />
        </button>
      </div>
    </AppDialog>
  );
}
