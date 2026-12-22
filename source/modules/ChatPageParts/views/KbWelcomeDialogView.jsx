import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function KbWelcomeDialogView({ open, setOpen, onGotoKBClicked }) {
  return (
    <AppDialog
      data-element-id="kb-welcome-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <Text as="h2" layout="center" scale="xl" weight="semibold" mb="4">
        <Trans id="hFjdEL" />
      </Text>
      <img
        src="/assets/search-kb-demo-light.png"
        className="dark:hidden w-full aspect-[1623/690]"
      />
      <img
        src="/assets/search-kb-demo-dark.png"
        className="hidden dark:block w-full aspect-[1623/690]"
      />
      <Stack className="max-w-xl" mx="auto" textAlign="center" textSize="sm">
        <Stack my="4" className="text-gray-500" space="2">
          <div>
            <Trans id="WKTsgj" />
          </div>
        </Stack>
        <ThemedButton
          data-element-id="kb-welcome-open-kb-button"
          onClick={() => {
            setOpen(false);
            onGotoKBClicked();
          }}
        >
          →
          <span>
            <Trans id="KblLWf" />
          </span>
        </ThemedButton>
      </Stack>
    </AppDialog>
  );
}
