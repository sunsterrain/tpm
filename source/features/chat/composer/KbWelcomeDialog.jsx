import { Box } from "../../../shared/ui/Box.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { DialogHeading } from "../../../shared/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { CenteredDialogText } from "../../../shared/ui/layout/CenteredDialogText.jsx";

export function KbWelcomeDialog({ open, setOpen, onGotoKBClicked }) {
  return (
    <AppDialog
      data-element-id="kb-welcome-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      size="lg"
    >
      <DialogHeading mb="4">
        <Trans id="hFjdEL" /* Search Knowledge Base */ />
      </DialogHeading>
      <Box
        as="img"
        src="/assets/search-kb-demo-light.png"
        fullWidth
        aspect="1623/690"
        display="dark hidden"
      />
      <Box
        as="img"
        src="/assets/search-kb-demo-dark.png"
        fullWidth
        hidden
        aspect="1623/690"
        display="dark block"
      />
      <CenteredDialogText>
        <Stack my="4" tone="captionGray" space="2">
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
      </CenteredDialogText>
    </AppDialog>
  );
}
