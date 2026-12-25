import { Stack } from "../../../shared/ui/Stack.jsx";
import { BoldCenteredError } from "../../../shared/ui/layout/BoldCenteredError.jsx";
import { ConversationErrorActions } from "./ConversationErrorActions.jsx";
import { ChatErrorBuyLicenseButton } from "./ConversationBodyElements.jsx";
import { GiftFlatIcon } from "../../../shared/icons/libraryIcons.js";
import { Trans } from "@lingui/react";

/** The error of the last reply, with what the user can do about it. */
export function ResponseErrorNotice({
  agentErrorText,
  messages,
  isProviderConfigured,
  isLicenseRequired,
  usesManagedKeysOnly,
  agentError,
  modelInfo,
  agentErrorType,
  getMainResponse,
  loading,
  clearErrors,
  clearCharacter,
  fallbackCharacter,
  regenerateLastMessage,
  setOpenBuy,
}) {
  return (
    <Stack mt="4">
      <BoldCenteredError px="4" weight="medium">
        {agentErrorText}
      </BoldCenteredError>
      {messages.length && isProviderConfigured && !isLicenseRequired ? (
        <ConversationErrorActions
          usesManagedKeysOnly={usesManagedKeysOnly}
          agentError={agentError}
          modelInfo={modelInfo}
          agentErrorType={agentErrorType}
          getMainResponse={getMainResponse}
          messages={messages}
          loading={loading}
          clearErrors={clearErrors}
          clearCharacter={clearCharacter}
          fallbackCharacter={fallbackCharacter}
          regenerateLastMessage={regenerateLastMessage}
        />
      ) : null}
      {isLicenseRequired ? (
        <Stack textAlign="center" my="4">
          <ChatErrorBuyLicenseButton
            data-element-id="chat-error-buy-license-button"
            onClick={() => setOpenBuy(true)}
            type="submit"
          >
            <GiftFlatIcon className="w-4 h-4" />
            <span>
              <Trans id="ldcOo7" /* Buy / Upgrade License */ />
            </span>
          </ChatErrorBuyLicenseButton>
        </Stack>
      ) : null}
    </Stack>
  );
}
