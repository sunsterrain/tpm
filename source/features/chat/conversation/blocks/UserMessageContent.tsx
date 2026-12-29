import { Text } from "../../../../shared/ui/Text.tsx";
import { BranchSplitIcon } from "../../../../shared/icons/BranchSplitIcon.tsx";
import { PaperclipIcon } from "../../../../shared/icons/PaperclipIcon.tsx";
import { Trans } from "@lingui/react";
import { Tooltip } from "react-tooltip";
import { UserMessageView } from "./UserMessageView.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import {
  AttachedFilesTile,
  DocumentAttachedRow,
  ForkChatButton,
  PreserveContentNote,
} from "./ResponseBlockElements.tsx";
import type { Message } from "../../../../shared/types";

interface UserMessageContentProps {
  message: Message;
  index: number;
  fontSize: number | null | undefined;
  isEditting: boolean;
  generalInstructions: any;
  onForkChat: (index: number, value: { defaultEditting: boolean }) => void;
}

/** What the user wrote, with the option to fork the chat while editing. */
export function UserMessageContent({
  message,
  index,
  fontSize,
  isEditting,
  generalInstructions,
  onForkChat,
}: UserMessageContentProps) {
  return (
    <>
      {message.type === "attachment" ? (
        <div>
          <DocumentAttachedRow>
            <AttachedFilesTile>
              <PaperclipIcon size="4" />
            </AttachedFilesTile>
            <div>
              <Stack weight="semibold">
                {message.metadata?.name ? (
                  <span>{message.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="wVeekH" /* Document Attached */ />
                  </span>
                )}
              </Stack>
              {message.metadata ? (
                <Text as="div" scale="xs" tone="captionGray">
                  <Trans
                    id="IPXOXm"
                    /* {0} characters */ values={{
                      0: message.metadata.characters,
                    }}
                  />
                  {", "}
                  <Trans
                    id="G1lxoh"
                    /* ~{0} tokens */ values={{
                      0: message.metadata.estimatedTokens,
                    }}
                  />
                </Text>
              ) : null}
            </div>
          </DocumentAttachedRow>
        </div>
      ) : (
        <UserMessageView
          fontSize={fontSize}
          isEditting={isEditting}
          generalInstructions={generalInstructions}
          content={message.content}
        />
      )}
      {isEditting ? (
        <>
          <PreserveContentNote>
            <Trans
              id="1w2Cpf" /* If you want to preserve this conversation, you can start a new chat from this point. */
            />
          </PreserveContentNote>
          <ForkChatButton
            icon={<BranchSplitIcon size="18px" />}
            data-element-id="fork-chat-button"
            onClick={() =>
              onForkChat(index, {
                defaultEditting: true,
              })
            }
          >
            <Trans id="JRJf8U" /* Fork Chat */ />
          </ForkChatButton>
          <Tooltip anchorSelect=".fork-chat-button" place="top">
            <Trans id="d9HU83" /* Start a new chat from here */ />
          </Tooltip>
        </>
      ) : null}
    </>
  );
}
