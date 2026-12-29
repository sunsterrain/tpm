import { ComboboxPopup } from "../ui/ComboboxPopup.tsx";
import { AgentCombobox } from "../../agents/AgentCombobox.tsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import type { Agent } from "../../../shared/types";
import type { Dispatch, RefObject, SetStateAction } from "react";

interface AgentListPopupProps {
  characterListRef: RefObject<any> | ((instance: any) => void | (() => void));
  systemCharacters: Agent[];
  dialogs: {
    [k: string]: {
      isOpen: any;
      setOpen: (nextOpen: boolean | ((wasOpen: boolean) => boolean)) => void;
    };
  };
  focusTextInput: () => void;
  fallbackCharacter: Agent;
  setCharacter: Dispatch<SetStateAction<Agent | null>>;
  handleMessageContentUpdate: (value: (text: string) => string) => void;
}

/** The agent picker that opens above the message box. */
export function AgentListPopup({
  characterListRef,
  systemCharacters,
  dialogs,
  focusTextInput,
  fallbackCharacter,
  setCharacter,
  handleMessageContentUpdate,
}: AgentListPopupProps) {
  return (
    <ComboboxPopup ref={characterListRef}>
      <AgentCombobox
        systemCharacters={systemCharacters}
        onEscape={({ reset }: { reset?: boolean } = {}) => {
          dialogs.agentList.setOpen(false);
          focusTextInput();
        }}
        onSelected={(event) => {
          if (event.id === fallbackCharacter?.id)
            toast.success(
              i18n._("{0} is already selected", {
                0: fallbackCharacter.title,
              }),
            );
          else {
            setCharacter(event as Agent);
            handleMessageContentUpdate((text) => (text.endsWith("@") ? text.slice(0, -1) : text));
            setTimeout(() => {
              focusTextInput();
            }, 300);
          }
        }}
      />
    </ComboboxPopup>
  );
}
