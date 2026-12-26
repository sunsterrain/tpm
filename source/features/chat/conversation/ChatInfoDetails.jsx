import { Column } from "../../../shared/ui/Column.jsx";
import { ChatTitleRegeneration } from "../history/ChatTitleRegeneration.jsx";
import { ChatInfoRow } from "../ui/ChatInfoRow.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { InfoCountBullet } from "./ChatInfoPanelElements.jsx";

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
}) {
  return (
    <Column gap="2" textSize="sm">
      <ChatTitleRegeneration
        chatTitle={chatTitle}
        onRegenerateTitleClicked={onRegenerateTitleClicked}
        containerClassName="leading-6 text-base font-semibold flex items-center gap-2"
      />
      {currentFolder ? (
        <ChatInfoRow>
          <span>
            <Trans id="kNqMMd" /* Folder */ />:
          </span>
          <Paragraph weight="medium" tone="strong">
            {localizeExamplesFolderTitle(currentFolder)}
          </Paragraph>
        </ChatInfoRow>
      ) : null}
      {createdAt ? (
        <WrappingRow tone="soft" align="center" gap="2">
          <span>
            <Trans id="YeUQpx" /* Created at */ />:
          </span>
          <Text weight="medium" tone="strong">
            {new Date(createdAt).toLocaleString()}
          </Text>
        </WrappingRow>
      ) : null}
      {lastAssistantMessage?.createdAt ? (
        <WrappingRow tone="soft" align="center" gap="2">
          <span className="min-w-[71px]">
            <Trans id="JGvwnU" /* Last used */ />:
          </span>
          <Text weight="medium" tone="strong">
            {new Date(lastAssistantMessage?.createdAt).toLocaleString()}
          </Text>
        </WrappingRow>
      ) : null}
      {selectedMultimodelIDs.length > 1 ? null : (
        <ChatInfoRow>
          <p>
            <Trans id="Xi_nPV" /* Current context length */ />:
          </p>
          <Row tone="strong" gap="1" weight="medium">
            <InfoCountBullet
              style={
                showContextLengthIndicator
                  ? {
                      backgroundImage: contextLengthImage,
                    }
                  : undefined
              }
            />
            <Trans
              id="BnhXW8"
              /* {currentContextLength} tokens */ values={{
                currentContextLength,
              }}
            />
            <Text scale="xs" weight="normal" tone="soft">
              ({currentContextLengthPercent}%)
            </Text>
          </Row>
        </ChatInfoRow>
      )}
    </Column>
  );
}
