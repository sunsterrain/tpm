import { InlineCharacterLabel, ActiveAgentRow } from "./ComposerTextAreaElements.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.jsx";
import { i18n } from "@lingui/core";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";

/** The agent that answers the next message, with a button to remove it. */
export function InlineAgentLabel({ character, setCharacter }) {
  return (
    <InlineCharacterLabel data-element-id="inline-character-label">
      <ActiveAgentRow>
        <ResolvedImageAndCharacterAvatar character={character} size="rounded-small" />
        <span>
          <Trans
            id="9SpTGy"
            /* Talking to <0>{0}</0> */ values={{
              0: character.title,
            }}
            components={{
              0: <b />,
            }}
          />
        </span>
      </ActiveAgentRow>
      <Button
        data-element-id="chat-input-remove-agent-button"
        aria-label={i18n._({
          id: "WEzOdk" /* Remove AI agent from chat */,
        })}
        onClick={() => setCharacter(null)}
        tone="body"
        hoverTone="strong"
        padding="iconMd"
      >
        <CloseIcon className="h-4 w-4" />
      </Button>
    </InlineCharacterLabel>
  );
}
