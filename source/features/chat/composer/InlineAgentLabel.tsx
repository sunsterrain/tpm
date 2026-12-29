import type { ComponentProps } from "react";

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
      <div className="flex items-center justify-start gap-2 w-full p-2">
        <ResolvedImageAndCharacterAvatar character={character} size="rounded-small" />
        <span>
          <Trans
            id="Talking to <0>{0}</0>"
            values={{
              0: character.title,
            }}
            components={{
              0: <b />,
            }}
          />
        </span>
      </div>
      <Button
        data-element-id="chat-input-remove-agent-button"
        aria-label={i18n._("Remove AI agent from chat")}
        onClick={() => setCharacter(null)}
        className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-2"
      >
        <CloseIcon className="w-4 h-4" />
      </Button>
    </InlineCharacterLabel>
  );
}

function InlineCharacterLabel(props: ComponentProps<"div">) {
  return (
    <div
      className="text-slate-600 dark:text-slate-400 flex w-full text-sm pb-0.5 space-x-1 truncate bg-slate-100 rounded-t-xl -mb-1 dark:bg-slate-950"
      {...props}
    />
  );
}
