import { ChatTitleRegeneration } from "../history/ChatTitleRegeneration.tsx";
import { Trans } from "@lingui/react";

import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";

import type { ReactNode } from "react";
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
        <ChatInfoRow label={<Trans id="Folder" />}>
          {localizeExamplesFolderTitle(currentFolder)}
        </ChatInfoRow>
      ) : null}
      {createdAt ? (
        <ChatInfoRow label={<Trans id="Created at" />}>
          {new Date(createdAt).toLocaleString()}
        </ChatInfoRow>
      ) : null}
      {lastAssistantMessage?.createdAt ? (
        <ChatInfoRow label={<Trans id="Last used" />} labelClassName="min-w-[71px]">
          {new Date(lastAssistantMessage.createdAt).toLocaleString()}
        </ChatInfoRow>
      ) : null}
      {selectedMultimodelIDs!.length > 1 ? null : (
        <ChatInfoRow label={<Trans id="Current context length" />}>
          <div className="flex items-center gap-1">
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

interface ChatInfoRowProps {
  label: ReactNode;
  labelClassName?: string;
  children: ReactNode;
}

function ChatInfoRow({ label, labelClassName, children }: ChatInfoRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      <span className={labelClassName}>{label}:</span>
      <div className="font-medium text-slate-900 dark:text-white">{children}</div>
    </div>
  );
}
