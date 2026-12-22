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
      <Stack weight="semibold" textAlign="center">
        <Trans id="nH-Dly" />
        <Text as="p" scale="xs" tone="soft" className="font-normal">
          <Trans id="Rve2BH" />
        </Text>
      </Stack>
      <Stack my="4" layout="row" align="center" justify="center">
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
      <Stack weight="semibold" textAlign="center">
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
