import { InlineCharacterLabel, ActiveAgentRow } from "./ComposerTextAreaElements.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.tsx";
import { i18n } from "@lingui/core";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { Agent } from "../../../shared/types";

/** The agent that answers the next message, with a button to remove it. */
export function InlineAgentLabel({
  character,
  setCharacter,
}: {
  character: Agent;
  setCharacter: (value: null) => void;
}) {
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
        <CloseIcon size="4" />
      </Button>
    </InlineCharacterLabel>
  );
}
