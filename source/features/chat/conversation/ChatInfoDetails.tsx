import { ChatTitleRegeneration } from "../history/ChatTitleRegeneration.tsx";
import { ChatInfoRow } from "../ui/ChatInfoRow.tsx";
import { Trans } from "@lingui/react";

import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";

import type { Folder, Message } from "../../../shared/types";

interface ChatInfoDetailsProps {
  chatTitle: string | undefined;
  onRegenerateTitleClicked: () => void;
  currentFolder: Folder | null | undefined;
  createdAt: string | number | Date | undefined;
  lastAssistantMessage: Message | undefined;
  selectedMultimodelIDs: string[] | undefined;
  showContextLengthIndicator: boolean;
  contextLengthImage: string;
  currentContextLength: any;
  currentContextLengthPercent: number;
}

export function ChatInfoDetails({
  chatTitle,
  onRegenerateTitleClicked,
  currentFolder,
  createdAt,
  lastAssistantMessage,
  selectedMultimodelIDs,
  showContextLengthIndicator,
  contextLengthImage,
  currentContextLength,
  currentContextLengthPercent,
}: ChatInfoDetailsProps) {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <ChatTitleRegeneration
        chatTitle={chatTitle}
        onRegenerateTitleClicked={onRegenerateTitleClicked}
        containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
      />
      {currentFolder ? (
        <ChatInfoRow>
          <span>
            <Trans id="Folder" />:
          </span>
          <p className="font-medium text-slate-900 dark:text-white">
            {localizeExamplesFolderTitle(currentFolder)}
          </p>
        </ChatInfoRow>
      ) : null}
      {createdAt ? (
        <div className="flex flex-wrap text-slate-500 dark:text-slate-400 items-center gap-2">
          <span>
            <Trans id="Created at" />:
          </span>
          <span className="font-medium text-slate-900 dark:text-white">
            {new Date(createdAt).toLocaleString()}
          </span>
        </div>
      ) : null}
      {lastAssistantMessage?.createdAt ? (
        <div className="flex flex-wrap text-slate-500 dark:text-slate-400 items-center gap-2">
          <span className="min-w-[71px]">
            <Trans id="Last used" />:
          </span>
          <span className="font-medium text-slate-900 dark:text-white">
            {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
          </span>
        </div>
      ) : null}
      {selectedMultimodelIDs!.length > 1 ? null : (
        <ChatInfoRow>
          <p>
            <Trans id="Current context length" />:
          </p>
          <div className="flex items-center text-slate-900 dark:text-white gap-1 font-medium">
            <div
              className="flex items-center justify-center rounded-full p-1 h-4 w-4 bg-slate-300"
              style={
                showContextLengthIndicator
                  ? {
                      backgroundImage: contextLengthImage,
                    }
                  : undefined
              }
            />
            <Trans
              id="{currentContextLength, plural, one {# token} other {# tokens}}"
              values={{
                currentContextLength,
              }}
            />
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              ({currentContextLengthPercent}%)
            </span>
          </div>
        </ChatInfoRow>
      )}
    </div>
  );
}
