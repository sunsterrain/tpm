import { Stack } from "../../../shared/ui/Stack.jsx";
import { CorsErrorNotice } from "../../providers/CorsErrorNotice.jsx";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.jsx";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { RefreshFlatIcon } from "../../../shared/icons/libraryIcons.js";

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
}) {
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
          icon={<CloseIcon className="w-4 h-4" />}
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
