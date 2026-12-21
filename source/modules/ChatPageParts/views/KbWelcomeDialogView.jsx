import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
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
      <Text
        as="h2"
        scale="xl"
        weight="semibold"
        layout="center"
        className="mb-4"
      >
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
      <div className="max-w-xl mx-auto text-center text-sm">
        <div className="my-4 text-gray-500 space-y-2">
          <div>
            <Trans id="WKTsgj" />
          </div>
        </div>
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
      </div>
    </AppDialog>
  );
}
