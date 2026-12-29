import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";

import { UserIcon } from "../../../shared/icons/libraryIcons.ts";

import type { useAgentEditorState } from "./useAgentEditorState.ts";

export function AgentPreviewHeading({
  editor,
}: {
  editor: ReturnType<typeof useAgentEditorState>;
}) {
  const { agentTitle, translate, characterDescription } = editor;
  return (
    <div className="flex justify-center mb-4">
      <AgentsEditorPreviewButton data-element-id="agents-editor-preview-button">
        <div className="flex items-center justify-center text-lg font-semibold mb-2 space-x-2 leading-6">
          <UserIcon className="w-4 h-4" />
          <span>{agentTitle || translate("Your character title")}</span>
        </div>
        <div className="text-xs text-gray-500">
          {characterDescription || translate("Your character description")}
        </div>
      </AgentsEditorPreviewButton>
    </div>
  );
}

function AgentsEditorPreviewButton(props: ButtonProps) {
  return (
    <Button
      className="flex flex-col border-gray-200 dark:border-gray-600 rounded-xl w-full p-4 text-start border overflow-hidden shadow-sm justify-start items-start"
      {...props}
    />
  );
}
