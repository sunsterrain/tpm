import { useSidebarColorHue2 } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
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
      <Stack weight="semibold" textAlign="center">
        <Trans id="nH-Dly" />
        <Paragraph scale="xs" tone="soft" className="font-normal">
          <Trans id="Rve2BH" />
        </Paragraph>
      </Stack>
      <CenteredRow my="4">
        <HuePicker
          color={hueToColor({
            hue: sidebarColorHue2,
            level: 20,
            format: "object",
          })}
          onChange={(event) => {
            setSidebarColorHue2(event.hsl.h);
          }}
        />
      </CenteredRow>
      <Stack weight="semibold" textAlign="center">
        <LinkButton
          data-element-id="sidebar-color-reset-button"
          onClick={() => {
            setSidebarColorHue2(DEFAULT_SIDEBAR_COLOR_HUE);
          }}
          weight="semibold"
        >
          <Trans id="L-rMC9" />
        </LinkButton>
      </Stack>
    </AppDialog>
  );
}
