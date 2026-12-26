import { AgentPinToggle } from "./PinAgentButtonElements.jsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { isAgentPinned } from "./agents.ts";
import { i18n } from "@lingui/core";
import { PinFilledIcon } from "../../shared/icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../../shared/icons/PinOutlineIcon.jsx";

export function PinAgentButton({
  character,
  characterSettings,
  setCharacterSettings,
  handleUpdate,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
}) {
  return (
    <AgentPinToggle
      data-element-id="agents-card-pin-button"
      data-element-key={character.id}
      pinned={isAgentPinned({
        character,
        characterSettings,
      })}
      id={`pin-character-${character.id}`}
      onClick={(event) => {
        let pinned;
        event.stopPropagation();
        if (character.type === "org-system" || character.type === "system") {
          pinned = characterSettings[character.id]
            ? !characterSettings[character.id]?.pinned
            : !character.pinned;
          setCharacterSettings({
            ...characterSettings,
            [character.id]: {
              ...(characterSettings[character.id] || {}),
              pinned,
            },
          });
        } else {
          pinned = !character.pinned;
          handleUpdate({
            ...character,
            pinned,
          });
        }
        if (pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder)) {
          setPinnedCharacterOrder((previousPinnedCharacterOrder) =>
            pinned
              ? [...previousPinnedCharacterOrder, character.id]
              : previousPinnedCharacterOrder.filter((characterID) => characterID !== character.id),
          );
        }
      }}
      {...tooltip(
        isAgentPinned({
          character,
          characterSettings,
        })
          ? i18n._({
              id: "Vl0t8k" /* Unpin this AI agent on the main page */,
            })
          : i18n._({
              id: "NGcwCb" /* Pin this AI agent on the main page */,
            }),
      )}
      aria-label={
        isAgentPinned({
          character,
          characterSettings,
        })
          ? i18n._({
              id: "Vl0t8k" /* Unpin this AI agent on the main page */,
            })
          : i18n._({
              id: "NGcwCb" /* Pin this AI agent on the main page */,
            })
      }
    >
      {isAgentPinned({
        character,
        characterSettings,
      }) ? (
        <PinFilledIcon size="18px" />
      ) : (
        <PinOutlineIcon size="18px" />
      )}
    </AgentPinToggle>
  );
}
