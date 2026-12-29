import { useMemo, useState } from "react";

/**
 * Every dialog and pop-up list the composer can open. More than one can be open at a time: a prompt's
 * preview opens above the prompt library it was picked from.
 */
const DIALOG_NAMES = [
  "agentList",
  "chatLimits",
  "chatSnapshot",
  "editTitle",
  "modelSettings",
  "outputSettings",
  "pinnedMessages",
  "promptLibrary",
  "promptPreview",
  "voiceInput",
];

/**
 * Which of the composer's dialogs are open. Each one is read and set by name:
 * `dialogs.modelSettings.isOpen`, `dialogs.modelSettings.setOpen(true)`. Every `setOpen` stays the same
 * function for as long as the chat is open, so effects and callbacks can leave it out of their dependencies.
 */
export function useComposerDialogs({ initiallyOpen }: { initiallyOpen: { outputSettings: any } }) {
  const [openByName, setOpenByName] = useState(() => ({
    ...Object.fromEntries(DIALOG_NAMES.map((name) => [name, false])),
    ...initiallyOpen,
  }));
  const [setters] = useState(() =>
    Object.fromEntries(
      DIALOG_NAMES.map((name) => [
        name,
        (nextOpen: boolean | ((wasOpen: boolean) => boolean)) =>
          setOpenByName((previous: any) => {
            const isOpen = typeof nextOpen === "function" ? nextOpen(previous[name]) : nextOpen;
            return Object.is(isOpen, previous[name]) ? previous : { ...previous, [name]: isOpen };
          }),
      ]),
    ),
  );
  return useMemo(
    () =>
      Object.fromEntries(
        DIALOG_NAMES.map((name) => [
          name,
          { isOpen: (openByName as any)[name], setOpen: setters[name] },
        ]),
      ),
    [openByName, setters],
  );
}
