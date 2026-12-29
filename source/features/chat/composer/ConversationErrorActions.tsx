import { Stack } from "../../../shared/ui/Stack.tsx";
import { CorsErrorNotice } from "../../providers/CorsErrorNotice.tsx";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.tsx";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { RefreshFlatIcon } from "../../../shared/icons/libraryIcons.ts";
import type { Agent, Message, Model } from "../../../shared/types";
import type { MouseEventHandler } from "react";

interface ConversationErrorActionsProps {
  usesManagedKeysOnly: boolean | undefined;
  agentError: any;
  modelInfo: Model;
  agentErrorType: any;
  getMainResponse: (messages: Message[]) => void;
  messages: Message[];
  loading: boolean;
  clearErrors: () => void;
  clearCharacter: () => void;
  fallbackCharacter: Agent;
  regenerateLastMessage: MouseEventHandler<HTMLButtonElement>;
}

export function ConversationErrorActions({
  usesManagedKeysOnly,
  agentError,
  modelInfo,
  agentErrorType,
  getMainResponse,
  messages,
  loading,
  clearErrors,
  clearCharacter,
  fallbackCharacter,
  regenerateLastMessage,
}: ConversationErrorActionsProps) {
  return (
    <Stack textAlign="center" my="4">
      {!usesManagedKeysOnly && agentError ? (
        <CorsErrorNotice modelID={agentError?.modelID} modelInfo={modelInfo} />
      ) : null}
      {agentErrorType === "max_execution_reached" ? (
        <PrimaryPillButton
          data-element-id="chat-error-continue-button"
          onClick={() => {
            getMainResponse(messages);
          }}
          type="submit"
          disabled={loading}
        >
          {"→ "}
          <span>
            <Trans id="xGVfLh" /* Continue */ />
          </span>
        </PrimaryPillButton>
      ) : agentErrorType === "agent_not_found" ? (
        <PrimaryPillButton
          icon={<CloseIcon size="4" />}
          data-element-id="chat-error-remove-agent-button"
          onClick={() => {
            clearErrors();
            clearCharacter();
          }}
          type="submit"
          variant="danger"
          disabled={loading}
        >
          <Trans
            id="V69Ifk"
            /* Remove "{0}" from chat */ values={{
              0: fallbackCharacter?.title,
            }}
          />
        </PrimaryPillButton>
      ) : (
        <PrimaryPillButton
          icon={<RefreshFlatIcon className="w-4 h-4" />}
          data-element-id="chat-error-regenerate-button"
          onClick={regenerateLastMessage}
          type="submit"
          disabled={loading}
        >
          <Trans id="6exX-8" /* Regenerate */ />
        </PrimaryPillButton>
      )}
    </Stack>
  );
}
