import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";

import { CloseSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import type { Translate } from "../../../shared/types";
import { AgentTitleAndPin } from "./AgentTitleAndPin.tsx";
import { AgentHistoryMenu } from "./AgentHistoryMenu.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";

interface AgentHeaderProps {
  editorHeaderClassName: string;
  avatarURL: string;
  agentTitle: string;
  translate: Translate;
  setPinned: Dispatch<SetStateAction<boolean>>;
  pinned: boolean;
  isExistingCharacter: boolean;
  showUpdateHistory: boolean;
  historyVersions: any[];
  onSelectHistoryVersion: () => void;
  handleUpdate: (event: MouseEvent<any>) => void;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  isAvatarUploading: boolean;
  isLoadingLimits: boolean;
  handleSaveAgent: (event: MouseEvent<any>) => void;
  closeIfConfirmed: (event: MouseEvent<any>) => void;
}

export function AgentHeader({
  editorHeaderClassName,
  avatarURL,
  agentTitle,
  translate,
  setPinned,
  pinned,
  isExistingCharacter,
  showUpdateHistory,
  historyVersions,
  onSelectHistoryVersion,
  handleUpdate,
  isGeneratingFields,
  isUpdating,
  isAvatarUploading,
  isLoadingLimits,
  handleSaveAgent,
  closeIfConfirmed,
}: AgentHeaderProps) {
  return (
    <AiAgentEditorHeader
      data-element-id="ai-agent-editor-header"
      className={`dark:border-zinc-700 sm:sticky ${joinClassNames("dark:bg-black", editorHeaderClassName || "top-0") || ""}`}
    >
      <AgentTitleAndPin
        avatarURL={avatarURL}
        agentTitle={agentTitle}
        translate={translate}
        setPinned={setPinned}
        pinned={pinned}
        isExistingCharacter={isExistingCharacter}
      />
      <div>
        <div className="flex gap-2">
          {showUpdateHistory && historyVersions?.length > 0 ? (
            <AgentHistoryMenu
              historyVersions={historyVersions}
              onSelectHistoryVersion={onSelectHistoryVersion}
            />
          ) : null}
          {isExistingCharacter ? (
            <ThemedButton
              data-element-id="save-ai-character-changes-button"
              onClick={handleUpdate}
              disabled={isGeneratingFields || isUpdating || isAvatarUploading || isLoadingLimits}
            >
              {isGeneratingFields || isUpdating ? <LoadingSpinner /> : null}
              <span className="sm:block hidden">
                <Trans id="Save Changes" />
              </span>
              <span className="block sm:hidden">
                <Trans id="Save" />
              </span>
            </ThemedButton>
          ) : (
            <ThemedButton
              loading={isGeneratingFields || isUpdating}
              data-element-id="save-ai-character-button"
              onClick={handleSaveAgent}
              disabled={isGeneratingFields || isUpdating || isAvatarUploading || isLoadingLimits}
            >
              <Trans id="Save" />
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="agents-editor-cancel-button"
            theme="transparent"
            disabled={isGeneratingFields || isUpdating || isAvatarUploading}
            onClick={closeIfConfirmed}
          >
            <span className="sm:block hidden">
              <Trans id="Cancel" />
            </span>
            <CloseSolidIcon className="block sm:hidden h-5 w-5 shrink-0" />
          </ThemedButton>
        </div>
      </div>
    </AiAgentEditorHeader>
  );
}

function AiAgentEditorHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex items-center justify-between gap-5 w-full fixed px-5 py-3 border-b bg-white z-10 ${className ?? ""}`}
      {...props}
    />
  );
}
