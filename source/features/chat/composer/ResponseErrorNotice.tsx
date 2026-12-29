import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { ConversationErrorActions } from "./ConversationErrorActions.tsx";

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
  agentErrorType: string;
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
    <div className="mt-4">
      <div className="text-sm font-medium text-red-500 text-center px-4">{agentErrorText}</div>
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
        <div className="text-center my-4">
          <ChatErrorBuyLicenseButton
            icon={<GiftFlatIcon className="w-4 h-4" />}
            data-element-id="chat-error-buy-license-button"
            onClick={() => setOpenBuy(true)}
            type="submit"
          >
            <Trans id="Buy / Upgrade License" />
          </ChatErrorBuyLicenseButton>
        </div>
      ) : null}
    </div>
  );
}

function ChatErrorBuyLicenseButton(props: ButtonProps) {
  return (
    <Button
      variant="success"
      className="rounded-full font-semibold inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base py-2 px-5"
      {...props}
    />
  );
}
