import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function MacAppDialogView() {
  let [flag, setFlag] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false);
  MountEffectHook(() => {
    !flag &&
      window.navigator.userAgent.includes("TypingMindMac") &&
      window.location.origin === "https://www.typingmind.com" &&
      setIsOpen(true);
  });
  return (
    <AppDialog
      data-element-id="mac-app-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      wide={true}
    >
      <Text
        as="h2"
        className="text-center"
        scale="xl"
        weight="bold"
        layout="row"
        extraClassName="justify-center space-x-2"
      >
        <span>
          <Trans id="ls6PRs" />
        </span>
      </Text>
      <Stack my="2" textAlign="start" textSize="sm">
        <Trans id="D7Tm8N" />
      </Stack>
      <Stack my="2" textAlign="start" textSize="sm">
        <Trans id="Av1IfJ" />
      </Stack>
      <Stack
        mt="4"
        textAlign="center"
        gap="2"
        layout="row"
        align="center"
        justify="center"
      >
        <a
          data-element-id="mac-app-download-link"
          target="_blank"
          href="https://www.typingmind.com/apps"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            <Trans id="mA9qRK" />
          </span>
        </a>
        <Button
          data-element-id="mac-app-dismiss-button"
          onClick={() => {
            setFlag(true);
            setIsOpen(false);
          }}
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="space1"
          focusRing
          scale="sm"
          padding="md"
          border
          className="border-transparent shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:ring-gray-500 disabled:bg-gray-500"
        >
          <span>
            <Trans id="Dd7YLj" />
          </span>
        </Button>
      </Stack>
    </AppDialog>
  );
}
