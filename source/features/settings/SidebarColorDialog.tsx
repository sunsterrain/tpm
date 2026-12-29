import { useSidebarColorHue } from "./appearancePreferences.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../../shared/utils/colors.ts";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { Dispatch, SetStateAction } from "react";

export function SidebarColorDialog({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [sidebarColorHue, setSidebarColorHue] = useSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
  return (
    <AppDialog
      data-element-id="sidebar-color-dialog"
      transparentBackdrop={true}
      open={open}
      setOpen={setOpen}
    >
      <div className="font-semibold text-center">
        <Trans id="Pick a color theme for the sidebar " />
        <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
          <Trans id="(only available in dark mode)" />
        </p>
      </div>
      <div className="flex items-center justify-center my-4">
        <HuePicker
          color={hueToColor({
            hue: sidebarColorHue,
            level: 20,
            format: "object",
          })}
          onChange={(event: any) => {
            setSidebarColorHue(event.hsl.h);
          }}
        />
      </div>
      <div className="font-semibold text-center">
        <LinkButton
          data-element-id="sidebar-color-reset-button"
          onClick={() => {
            setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
          }}
          className="font-semibold"
        >
          <Trans id="Reset to default" />
        </LinkButton>
      </div>
    </AppDialog>
  );
}
