import { useCallback } from "react";

const FOCUS_DELAY_MS = 400;

/**
 * The model settings dialog of one chat: whether it is open, how to open it, and what happens when another
 * model is picked in it. `ModelSettingsDialog` draws it.
 */
export function useModelSettings({
  dialog,
  selectModel,
  setSelectedModelIDs,
  focusTextInput,
}: {
  dialog: { isOpen: boolean; setOpen: (nextOpen: boolean) => void };
  selectModel: (fallbackModel: string) => void;
  setSelectedModelIDs: (value: string[]) => void;
  focusTextInput: (forceFocus?: boolean | undefined) => void;
}) {
  const { isOpen, setOpen } = dialog;
  const openModelSettings = useCallback(() => {
    setOpen(true);
  }, [setOpen]);
  const changeModel = useCallback(
    (modelID: string) => {
      selectModel(modelID);
      setSelectedModelIDs([modelID]);
      setTimeout(() => {
        focusTextInput();
      }, FOCUS_DELAY_MS);
    },
    [focusTextInput, selectModel, setSelectedModelIDs],
  );
  return { isOpen, setOpen, openModelSettings, changeModel };
}
