import { Stack } from "../../../shared/ui/Stack.jsx";
import { CorsErrorNotice } from "../../providers/CorsErrorNotice.jsx";
import { PrimaryPillButton } from "../ui/PrimaryPillButton.jsx";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { RefreshFlatIcon } from "../../../shared/icons/RefreshFlatIcon.jsx";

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
          data-element-id="chat-error-remove-agent-button"
          onClick={() => {
            clearErrors();
            clearCharacter();
          }}
          type="submit"
          variant="danger"
          disabled={loading}
        >
          <CloseIcon className="w-4 h-4" />
          <span>
            <Trans
              id="V69Ifk"
              /* Remove "{0}" from chat */ values={{
                0: fallbackCharacter?.title,
              }}
            />
          </span>
        </PrimaryPillButton>
      ) : (
        <PrimaryPillButton
          data-element-id="chat-error-regenerate-button"
          onClick={regenerateLastMessage}
          type="submit"
          disabled={loading}
        >
          <RefreshFlatIcon className="w-4 h-4" />
          <span>
            <Trans id="6exX-8" /* Regenerate */ />
          </span>
        </PrimaryPillButton>
      )}
    </Stack>
  );
}
