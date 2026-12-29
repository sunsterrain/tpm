import { Stack } from "../../../shared/ui/Stack.tsx";
import { BoldCenteredError } from "../../../shared/ui/layout/BoldCenteredError.tsx";
import { ConversationErrorActions } from "./ConversationErrorActions.tsx";
import { ChatErrorBuyLicenseButton } from "./ConversationBodyElements.tsx";
import { GiftFlatIcon } from "../../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import type { Agent, Message, Model } from "../../../shared/types";
import type { MouseEventHandler, ReactNode } from "react";

interface ResponseErrorNoticeProps {
  agentErrorText: ReactNode;
  messages: Message[];
  isProviderConfigured: boolean;
  isLicenseRequired: boolean;
  usesManagedKeysOnly?: boolean;
  agentError: any;
  modelInfo: Model;
  agentErrorType: any;
  getMainResponse: (messages: Message[]) => void;
  loading: boolean;
  clearErrors: () => void;
  clearCharacter: () => void;
  fallbackCharacter: Agent;
  regenerateLastMessage: MouseEventHandler<HTMLButtonElement>;
  setOpenBuy: (value: boolean) => void;
}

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
}: ResponseErrorNoticeProps) {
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
            icon={<GiftFlatIcon className="w-4 h-4" />}
            data-element-id="chat-error-buy-license-button"
            onClick={() => setOpenBuy(true)}
            type="submit"
          >
            <Trans id="ldcOo7" /* Buy / Upgrade License */ />
          </ChatErrorBuyLicenseButton>
        </Stack>
      ) : null}
    </Stack>
  );
}
