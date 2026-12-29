import { useSidebarColorHue } from "./appearancePreferences.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../../shared/utils/colors.ts";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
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
      <Stack weight="semibold" textAlign="center">
        <Trans id="nH-Dly" /* Pick a color theme for the sidebar */ />
        <Paragraph scale="xs" tone="soft" weight="normal">
          <Trans id="Rve2BH" /* (only available in dark mode) */ />
        </Paragraph>
      </Stack>
      <CenteredRow my="4">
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
      </CenteredRow>
      <Stack weight="semibold" textAlign="center">
        <LinkButton
          data-element-id="sidebar-color-reset-button"
          onClick={() => {
            setSidebarColorHue(DEFAULT_SIDEBAR_COLOR_HUE);
          }}
          weight="semibold"
        >
          <Trans id="L-rMC9" /* Reset to default */ />
        </LinkButton>
      </Stack>
    </AppDialog>
  );
}
