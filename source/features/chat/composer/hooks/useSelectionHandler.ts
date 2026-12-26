/** Acts on what was picked in the composer's search list: a model, action, prompt, agent or chat. */
export function useSelectionHandler({
  composer,
  page,
  selectPrompt,
}: {
  composer: any;
  page: any;
  selectPrompt: any;
}) {
  const { onChatSelected, onNewChatRequested } = page;
  const { focusTextInput, selectModel } = composer.composerInput;
  const { dialogs } = composer;

  const openByAction: Record<string, any> = {
    "open-prompt-library": () => dialogs.promptLibrary.setOpen(true),
    "open-ai-characters": () => dialogs.agentList.setOpen(true),
    "open-output-settings": () => dialogs.outputSettings.setOpen(true),
    "upload-files": () => composer.uploadDocumentButtonRef.current?.click(),
    "voice-input": () => dialogs.voiceInput.setOpen(true),
    "open-editor": () => composer.sidePanel.openDraftEditor(),
  };

  return async (item: any, search: any) => {
    if (item?.type === "model") {
      selectModel(item.id);
      composer.chatModel.setSelectedMultimodelIDs([item.id]);
      setTimeout(() => {
        focusTextInput();
      }, 400);
    } else if (item?.action) {
      if (composer.content === "/") {
        composer.draftActions.handleMessageContentUpdate("");
      }
      openByAction[item.action]?.();
    } else if (item.type === "prompt") {
      selectPrompt(item);
    } else if (item.type === "character") {
      onNewChatRequested({ character: item });
    } else {
      setTimeout(() => {
        onChatSelected(item, { search });
      }, 100);
    }
  };
}
