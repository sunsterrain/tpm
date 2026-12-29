import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { AgentsCardPinButton } from "./StaticCategoryNavigationElements.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { isAgentPinned } from "./agents.ts";
import { i18n } from "@lingui/core";
import { PinFilledIcon } from "../../shared/icons/PinFilledIcon.tsx";
import { PinOutlineIcon } from "../../shared/icons/PinOutlineIcon.tsx";
import type { Agent } from "../../shared/types";

function AgentPinToggle({ pinned, ...props }: Omit<ButtonProps, "pinned"> & { pinned: boolean }) {
  return (
    <AgentsCardPinButton
      className={joinClassNames(
        "disabled:select-none",
        pinned
          ? "text-blue-500 opacity-100"
          : "text-gray-400 hover:text-black dark:hover:text-white",
      )}
      {...props}
    />
  );
}

interface PinAgentButtonProps {
  character: Agent;
  characterSettings: Record<string, any>;
  setCharacterSettings: (
    nextStateOrUpdater:
      | Record<string, any>
      | ((previousState: Record<string, any>) => Record<string, any>),
  ) => void;
  handleUpdate: (character: Agent) => void;
  pinnedCharacterOrder: string[] | null;
  setPinnedCharacterOrder: (
    nextStateOrUpdater: (previousPinnedCharacterOrder: any) => string[] | null,
  ) => void;
}

export function PinAgentButton({
  character,
  characterSettings,
  setCharacterSettings,
  handleUpdate,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
}: PinAgentButtonProps) {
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
              : previousPinnedCharacterOrder.filter(
                  (characterID: string) => characterID !== character.id,
                ),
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
