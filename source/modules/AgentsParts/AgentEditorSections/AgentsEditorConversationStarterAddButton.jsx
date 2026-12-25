import { Stack } from "../../components/ui/Stack.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";

import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { v4 as uuidv4 } from "uuid";
import { PlusIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { RoomyTextField } from "../../components/fields/RoomyTextField.jsx";
export function AgentsEditorConversationStarterAddButton({
  _,
  agentEditorStateFlag,
  isUpdating,
  setConversationStarters,
  conversationStarters,
}) {
  return (
    <Stack space="4">
      {conversationStarters.map((conversationStarter, index) => (
        <SplitRow gap="2" key={conversationStarter.id}>
          <RoomyTextField
            data-element-id="agents-editor-conversation-starter-input"
            data-element-key={conversationStarter.id}
            type="text"
            placeholder={_({
              id: "Xuxz6A" /* E.g., Hello assistant, what can you help me with? */,
            })}
            className="dark:border-gray-500"
            value={conversationStarter.text}
            onChange={(event) => {
              setConversationStarters((previousState) => {
                const previousStateCopy = [...previousState];
                previousStateCopy[index].text = event.target.value;
                return previousStateCopy;
              });
            }}
            disabled={agentEditorStateFlag || isUpdating}
          />
          <ConfirmationButton
            data-element-id="agents-editor-conversation-starter-delete-button"
            data-element-key={conversationStarter.id}
            onConfirmed={() => {
              setConversationStarters((previousState) => {
                const previousStateCopy = [...previousState];
                previousStateCopy.splice(index, 1);
                return previousStateCopy;
              });
            }}
            weight="semibold"
            tone="error"
            underlineOnHover
          >
            <Trans id="t_YqKh" /* Remove */ />
          </ConfirmationButton>
        </SplitRow>
      ))}
      <LinkButton
        data-element-id="agents-editor-conversation-starter-add-button"
        onClick={() => {
          setConversationStarters((previousState) => [
            ...previousState,
            {
              id: uuidv4(),
              text: "",
            },
          ]);
        }}
        weight="semibold"
        layout="rowCenter"
        gap="1"
      >
        <PlusIcon className="w-4 h-4" />
        <span>
          <Trans id="-7MTQz" /* Add Conversation Starters */ />
        </span>
      </LinkButton>
    </Stack>
  );
}
