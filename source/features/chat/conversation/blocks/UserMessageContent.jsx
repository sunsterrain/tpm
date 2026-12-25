import { Text } from "../../../../shared/ui/Text.jsx";
import { BranchSplitIcon } from "../../../../shared/icons/EditChatAndExternalLinkIcons.jsx";
import { PaperclipIcon } from "../../../../shared/icons/PaperclipIcon.jsx";
import { Trans } from "@lingui/react";
import { Tooltip } from "react-tooltip";
import { UserMessageView } from "./UserMessageView.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import {
  AttachedFilesTile,
  DocumentAttachedRow,
  ForkChatButton,
  PreserveContentNote,
} from "./ResponseBlockElements.jsx";

/** What the user wrote, with the option to fork the chat while editing. */
export function UserMessageContent({
  message,
  index,
  fontSize,
  isEditting,
  generalInstructions,
  onForkChat,
}) {
  return (
    <>
      {message.type === "attachment" ? (
        <div>
          <DocumentAttachedRow>
            <AttachedFilesTile>
              <PaperclipIcon className="w-4 h-4" />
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
            data-element-id="fork-chat-button"
            onClick={() =>
              onForkChat(index, {
                defaultEditting: true,
              })
            }
          >
            <BranchSplitIcon className="w-[18px] h-[18px]" />
            <span>
              <Trans id="JRJf8U" /* Fork Chat */ />
            </span>
          </ForkChatButton>
          <Tooltip anchorSelect=".fork-chat-button" place="top">
            <Trans id="d9HU83" /* Start a new chat from here */ />
          </Tooltip>
        </>
      ) : null}
    </>
  );
}
