import { tooltip } from "../../shared/ui/tooltip.js";
import { AgentsCardPinButton } from "./StaticCategoryNavigationElements.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { isAgentPinned } from "./agents.js";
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
    <AgentsCardPinButton
      data-element-id="agents-card-pin-button"
      data-element-key={character.id}
      className={joinClassNames(
        "disabled:select-none",
        isAgentPinned({
          character,
          characterSettings,
        })
          ? "text-blue-500 opacity-100"
          : "text-gray-400 hover:text-black dark:hover:text-white",
      )}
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
        <PinFilledIcon className="w-[18px] h-[18px]" />
      ) : (
        <PinOutlineIcon className="w-[18px] h-[18px]" />
      )}
    </AgentsCardPinButton>
  );
}
