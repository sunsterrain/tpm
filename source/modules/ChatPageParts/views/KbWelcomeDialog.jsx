import { AppDialog } from "../../Dialog.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
export function KbWelcomeDialog({ open, setOpen, onGotoKBClicked }) {
  return (
    <AppDialog
      data-element-id="kb-welcome-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <DialogHeading mb="4">
        <Trans id="hFjdEL" /* Search Knowledge Base */ />
      </DialogHeading>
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
            <Trans
              id="WKTsgj" /* Upload or connect your data. AI agents can lookup documents from your knowledge base when... */
            />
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
            <Trans id="KblLWf" /* Set up Knowledge Base now */ />
          </span>
        </ThemedButton>
      </Stack>
    </AppDialog>
  );
}
