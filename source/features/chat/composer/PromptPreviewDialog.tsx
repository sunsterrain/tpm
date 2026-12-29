import type { Prompt } from "../../../shared/types";
import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { useComposerDraft, useChatPanels } from "./context/composerContexts.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

/** Read a prompt before using it. */
export function PromptPreviewDialog() {
  const { selectPrompt, selectedPrompt } = useComposerDraft();
  const { dialogs } = useChatPanels();
  return (
    <AppDialog
      data-element-id="chat-prompt-preview-dialog"
      open={dialogs.promptPreview.isOpen}
      setOpen={dialogs.promptPreview.setOpen}
      title={selectedPrompt?.title || i18n._("Prompt Preview")}
      size="xl"
      customZ="z-[80]"
      showCloseButton={false}
    >
      <div className="mt-4 space-y-4">
        <div className="whitespace-pre-wrap break-words text-sm">
          {selectedPrompt?.prompt || ""}
        </div>
        <div className="flex items-center justify-end gap-2">
          <ChatPromptPreviewUseButton
            data-element-id="chat-prompt-preview-use-button"
            onClick={() => {
              dialogs.promptLibrary.setOpen(false);
              selectPrompt(selectedPrompt as Prompt);
              dialogs.promptPreview.setOpen(false);
            }}
          >
            <Trans id="Use now" />
          </ChatPromptPreviewUseButton>
          <ChatPromptPreviewCloseButton
            data-element-id="chat-prompt-preview-close-button"
            onClick={() => {
              dialogs.promptPreview.setOpen(false);
            }}
          >
            <Trans id="Close" />
          </ChatPromptPreviewCloseButton>
        </div>
      </div>
    </AppDialog>
  );
}

function ChatPromptPreviewUseButton(props: ButtonProps) {
  return (
    <Button
      variant="solid"
      className="rounded-xl font-semibold inline-flex items-center justify-center gap-1.5 transition-colors text-sm px-4 text-center antialiased focus-visible:outline-offset-2 py-2.5 sm:text-base leading-normal"
      {...props}
    />
  );
}

function ChatPromptPreviewCloseButton(props: ButtonProps) {
  return (
    <Button
      className="dark:disabled:text-neutral-500 disabled:text-neutral-400 rounded-xl font-semibold inline-flex items-center justify-center gap-1.5 transition-colors text-sm px-4 text-center antialiased focus-visible:outline-offset-2 bg-white focus-visible:outline-white py-2.5 sm:text-base leading-normal disabled:bg-gray-200 text-slate-800 hover:bg-slate-200 active:bg-slate-300"
      {...props}
    />
  );
}
