import type { ConversationStarter, Translate } from "../../../shared/types";

import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { RoomyTextField } from "../ui/RoomyTextField.tsx";

interface ConversationStarterFieldsProps {
  translate: Translate;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  setConversationStarters: (value: (previousState: any) => any[]) => void;
  conversationStarters: ConversationStarter[];
}

export function ConversationStarterFields({
  translate,
  isGeneratingFields,
  isUpdating,
  setConversationStarters,
  conversationStarters,
}: ConversationStarterFieldsProps) {
  return (
    <div className="space-y-4">
      {conversationStarters.map((conversationStarter, index) => (
        <div className="flex justify-between items-center gap-2" key={conversationStarter.id}>
          <RoomyTextField
            data-element-id="agents-editor-conversation-starter-input"
            data-element-key={conversationStarter.id}
            type="text"
            placeholder={translate("E.g., Hello assistant, what can you help me with?")}
            className="dark:border-gray-500"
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
            className="font-semibold text-red-500 hover:underline"
          >
            <Trans id="Remove" />
          </ConfirmationButton>
        </div>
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
        className="font-semibold flex items-center justify-center gap-1"
      >
        <Trans id="Add Conversation Starters" />
      </LinkButton>
    </div>
  );
}
