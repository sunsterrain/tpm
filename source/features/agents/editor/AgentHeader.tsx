import type { Translate } from "../../../shared/types";
import { AgentTitleAndPin } from "./AgentTitleAndPin.tsx";
import { AgentHistoryMenu } from "./AgentHistoryMenu.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";

import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";

import { AiAgentEditorHeader, PhoneCloseIcon } from "./AgentHeaderElements.tsx";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface AgentHeaderProps {
  editorHeaderClassName: string;
  avatarURL: string;
  agentTitle: string;
  _: Translate;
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
  _,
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
      line="dark zinc-700"
      positionSm="sticky"
      className={joinClassNames("dark:bg-black", editorHeaderClassName || "top-0")}
    >
      <AgentTitleAndPin
        avatarURL={avatarURL}
        agentTitle={agentTitle}
        _={_}
        setPinned={setPinned}
        pinned={pinned}
        isExistingCharacter={isExistingCharacter}
      />
      <div>
        <Row gap="2" align="none">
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
              <Text from="small" hidden>
                <Trans id="IUwGEM" /* Save Changes */ />
              </Text>
              <Text block from="onlyPhone">
                <Trans id="tfDRzk" /* Save */ />
              </Text>
            </ThemedButton>
          ) : (
            <ThemedButton
              loading={isGeneratingFields || isUpdating}
              data-element-id="save-ai-character-button"
              onClick={handleSaveAgent}
              disabled={isGeneratingFields || isUpdating || isAvatarUploading || isLoadingLimits}
            >
              <Trans id="tfDRzk" /* Save */ />
            </ThemedButton>
          )}
          <ThemedButton
            data-element-id="agents-editor-cancel-button"
            theme="transparent"
            disabled={isGeneratingFields || isUpdating || isAvatarUploading}
            onClick={closeIfConfirmed}
          >
            <Text from="small" hidden>
              <Trans id="dEgA5A" /* Cancel */ />
            </Text>
            <PhoneCloseIcon />
          </ThemedButton>
        </Row>
      </div>
    </AiAgentEditorHeader>
  );
}
