import { ComboboxPopup } from "../ui/ComboboxPopup.jsx";
import { AgentCombobox } from "../../agents/AgentCombobox.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";

/** The agent picker that opens above the message box. */
export function AgentListPopup({
  characterListRef,
  systemCharacters,
  dialogs,
  focusTextInput,
  fallbackCharacter,
  setCharacter,
  handleMessageContentUpdate,
}) {
  return (
    <ComboboxPopup ref={characterListRef}>
      <AgentCombobox
        systemCharacters={systemCharacters}
        onEscape={({ reset } = {}) => {
          dialogs.agentList.setOpen(false);
          focusTextInput();
        }}
        onSelected={(event) => {
          if (event.id === fallbackCharacter?.id)
            toast.success(
              i18n._({
                id: "4cp8tX" /* {0} is already selected */,
                values: {
                  0: fallbackCharacter.title,
                },
              }),
            );
          else {
            setCharacter(event);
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
