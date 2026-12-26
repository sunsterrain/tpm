import { useComposerDraft, useChatPanels } from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import {
  ChatPromptPreviewCloseButton,
  ChatPromptPreviewUseButton,
} from "./ChatSpaceBackgroundElements.jsx";

/** Read a prompt before using it. */
export function PromptPreviewDialog() {
  const { selectPrompt, selectedPrompt } = useComposerDraft();
  const { dialogs } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-prompt-preview-dialog"
      open={dialogs.promptPreview.isOpen}
      setOpen={dialogs.promptPreview.setOpen}
      title={
        selectedPrompt?.title ||
        i18n._({
          id: "mryL0B" /* Prompt Preview */,
        })
      }
      size="xl"
      customZ="z-[80]"
      showCloseButton={false}
    >
      <Stack mt="4" space="4">
        <Box wrapText="keepAndWrap" textSize="sm">
          {selectedPrompt?.prompt || ""}
        </Box>
        <Row justify="end" gap="2">
          <ChatPromptPreviewUseButton
            data-element-id="chat-prompt-preview-use-button"
            onClick={() => {
              dialogs.promptLibrary.setOpen(false);
              selectPrompt(selectedPrompt);
              dialogs.promptPreview.setOpen(false);
            }}
          >
            <Trans id="v5uSXR" /* Use now */ />
          </ChatPromptPreviewUseButton>
          <ChatPromptPreviewCloseButton
            data-element-id="chat-prompt-preview-close-button"
            onClick={() => {
              dialogs.promptPreview.setOpen(false);
            }}
          >
            <Trans id="yz7wBu" /* Close */ />
          </ChatPromptPreviewCloseButton>
        </Row>
      </Stack>
    </AppDialog>
  );
}
