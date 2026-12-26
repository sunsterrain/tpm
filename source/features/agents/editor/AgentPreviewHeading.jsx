import { Row } from "../../../shared/ui/Row.jsx";
import { AgentsEditorPreviewButton, AgentEditorTitleRow } from "../AgentEditorElements.jsx";
import { UserIcon } from "../../../shared/icons/libraryIcons.ts";
import { Text } from "../../../shared/ui/Text.jsx";

export function AgentPreviewHeading({ editor }) {
  const { agentTitle, _, characterDescription } = editor;
  return (
    <Row justify="center" mb="4" align="none">
      <AgentsEditorPreviewButton data-element-id="agents-editor-preview-button">
        <AgentEditorTitleRow>
          <UserIcon className="w-4 h-4" />
          <span>
            {agentTitle ||
              _({
                id: "abiI8L" /* Your character title */,
              })}
          </span>
        </AgentEditorTitleRow>
        <Text as="div" scale="xs" tone="captionGray">
          {characterDescription ||
            _({
              id: "BS31Ou" /* Your character description */,
            })}
        </Text>
      </AgentsEditorPreviewButton>
    </Row>
  );
}
