import { Stack } from "../../components/ui/Stack.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
import { v4 as uuidv4 } from "uuid";
import { PlusIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
export function AgentsEditorConversationStarterAddButton({
  _,
  agentEditorStateFlag,
  isUpdating,
  setState6: setState,
  agentEditorState,
}) {
  return (
    <Stack space="4">
      {agentEditorState.map((item, index) => (
        <SplitRow gap="2" key={item.id}>
          <Field
            data-element-id="agents-editor-conversation-starter-input"
            data-element-key={item.id}
            type="text"
            placeholder={_({
              id: "Xuxz6A" /* E.g., Hello assistant, what can you help me with? */,
            })}
            variant="raisedLight"
            scale="roomy"
            rounded="md"
            layout="animated"
            focusLineDark="blue"
            className="dark:border-gray-500"
            value={item.text}
            onChange={(event) => {
              setState((previousState) => {
                const items = [...previousState];
                items[index].text = event.target.value;
                return items;
              });
            }}
            disabled={agentEditorStateFlag || isUpdating}
          />
          <ConfirmationButton
            data-element-id="agents-editor-conversation-starter-delete-button"
            data-element-key={item.id}
            onConfirmed={() => {
              setState((previousState) => {
                const items = [...previousState];
                items.splice(index, 1);
                return items;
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
          setState((previousState) => [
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
