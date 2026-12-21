import { useSidebarColorHue2 } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { DEFAULT_SIDEBAR_COLOR_HUE, hueToColor } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { HuePicker } from "react-color";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      <Stack textAlign="center" weight="semibold">
        <Trans id="nH-Dly" />
        <Text as="p" tone="soft" scale="xs" className="font-normal">
          <Trans id="Rve2BH" />
        </Text>
      </Stack>
      <Stack layout="row" align="center" justify="center" className="my-4">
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
      </Stack>
      <Stack textAlign="center" weight="semibold">
        <Button
          data-element-id="sidebar-color-reset-button"
          onClick={() => {
            setSidebarColorHue2(DEFAULT_SIDEBAR_COLOR_HUE);
          }}
          variant="link"
          weight="semibold"
        >
          <Trans id="L-rMC9" />
        </Button>
      </Stack>
    </AppDialog>
  );
}
