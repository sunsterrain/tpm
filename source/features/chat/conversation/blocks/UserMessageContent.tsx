import type { ComponentProps } from "react";

import { type ButtonProps, Button } from "../../../../shared/ui/Button.tsx";

import { BranchSplitIcon } from "../../../../shared/icons/BranchSplitIcon.tsx";
import { PaperclipIcon } from "../../../../shared/icons/PaperclipIcon.tsx";
import { Trans } from "@lingui/react";
import { Tooltip } from "react-tooltip";
import { UserMessageView } from "./UserMessageView.tsx";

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
          <div className="flex items-start text-sm text-gray-500 justify-start gap-2">
            <AttachedFilesTile>
              <PaperclipIcon className="w-4 h-4" />
            </AttachedFilesTile>
            <div>
              <div className="font-semibold">
                {message.metadata?.name ? (
                  <span>{message.metadata?.name}</span>
                ) : (
                  <span>
                    <Trans id="Document Attached" />
                  </span>
                )}
              </div>
              {message.metadata ? (
                <div className="text-xs text-gray-500">
                  <Trans
                    id="{0, plural, one {# character} other {# characters}}"
                    values={{
                      0: message.metadata.characters,
                    }}
                  />
                  {", "}
                  <Trans
                    id="{0, plural, one {~# token} other {~# tokens}}"
                    values={{
                      0: message.metadata.estimatedTokens,
                    }}
                  />
                </div>
              ) : null}
            </div>
          </div>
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
          <div className="my-2 text-slate-600 dark:text-slate-400 text-xs font-normal">
            <Trans id="If you want to preserve this conversation, you can start a new chat from this point." />
          </div>
          <ForkChatButton
            icon={<BranchSplitIcon className="w-[18px] h-[18px]" />}
            data-element-id="fork-chat-button"
            onClick={() =>
              onForkChat(index, {
                defaultEditting: true,
              })
            }
          >
            <Trans id="Fork Chat" />
          </ForkChatButton>
          <Tooltip anchorSelect=".fork-chat-button" place="top">
            <Trans id="Start a new chat from here" />
          </Tooltip>
        </>
      ) : null}
    </>
  );
}

function AttachedFilesTile(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-200 dark:bg-gray-700 h-9 w-9 flex items-center justify-center rounded-md flex-shrink-0"
      {...props}
    />
  );
}

function ForkChatButton(props: ButtonProps) {
  return (
    <Button
      variant="ink"
      className="inline-flex items-center justify-center focus-visible:outline-slate-500 rounded-lg font-semibold transition-all text-sm text-center focus-visible:outline-offset-2 group ps-2.5 h-9 leading-5 pe-3.5 fork-chat-button space-x-1.5"
      {...props}
    />
  );
}
