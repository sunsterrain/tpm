import { AgentTitleAndPin } from "./AgentTitleAndPin.jsx";
import { AgentHistoryMenu } from "./AgentHistoryMenu.jsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";

import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

import { AiAgentEditorHeader, PhoneCloseIcon } from "./AgentHeaderElements.jsx";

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
}) {
  return (
    <AiAgentEditorHeader
      data-element-id="ai-agent-editor-header"
      className={joinClassNames(
        "dark:bg-black sm:sticky dark:border-zinc-700",
        editorHeaderClassName || "top-0",
      )}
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
              data-element-id="save-ai-character-button"
              onClick={handleSaveAgent}
              disabled={isGeneratingFields || isUpdating || isAvatarUploading || isLoadingLimits}
            >
              {isGeneratingFields || isUpdating ? <LoadingSpinner /> : null}
              <span>
                <Trans id="tfDRzk" /* Save */ />
              </span>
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
