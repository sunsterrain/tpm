import type { ConversationStarter } from "../../../shared/types";
import type { Translate } from "../../../shared/types";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { RoomyTextField } from "../ui/RoomyTextField.tsx";

interface ConversationStarterFieldsProps {
  _: Translate;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  setConversationStarters: (value: (previousState: any) => any[]) => void;
  conversationStarters: ConversationStarter[];
}

export function ConversationStarterFields({
  _,
  isGeneratingFields,
  isUpdating,
  setConversationStarters,
  conversationStarters,
}: ConversationStarterFieldsProps) {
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
            lineColor="dark gray-500"
            value={conversationStarter.text}
            onChange={(event) => {
              setConversationStarters((previousState) => {
                const previousStateCopy = [...previousState];
                previousStateCopy[index].text = event.target.value;
                return previousStateCopy;
              });
            }}
            disabled={isGeneratingFields || isUpdating}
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
        icon={<PlusSolidIcon className="w-4 h-4" />}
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
        <Trans id="-7MTQz" /* Add Conversation Starters */ />
      </LinkButton>
    </Stack>
  );
}
