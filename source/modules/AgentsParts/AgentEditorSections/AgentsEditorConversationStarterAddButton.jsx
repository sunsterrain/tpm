import { Stack } from "../../components/ui/Stack.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../components/ui/Button.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { PlusIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
export function AgentsEditorConversationStarterAddButton({
  _,
  flag,
  isUpdating,
  setState6,
  state6,
}) {
  return (
    <Stack space="4">
      {state6.map((item, index) => (
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="2"
          key={item.id}
        >
          <Field
            as="input"
            data-element-id="agents-editor-conversation-starter-input"
            data-element-key={item.id}
            type="text"
            placeholder={_({
              id: "Xuxz6A",
            })}
            variant="raisedLight"
            scale="roomy"
            rounded="md"
            layout="animated"
            className="dark:border-gray-500 dark:focus:border-blue-500"
            value={item.text}
            onChange={(event) => {
              setState6((previousState6) => {
                let items = [...previousState6];
                items[index].text = event.target.value;
                return items;
              });
            }}
            disabled={flag || isUpdating}
          />
          <ConfirmationButton
            data-element-id="agents-editor-conversation-starter-delete-button"
            data-element-key={item.id}
            onConfirmed={() => {
              setState6((previousState6) => {
                let items = [...previousState6];
                items.splice(index, 1);
                return items;
              });
            }}
            className="text-red-500 font-semibold hover:underline"
          >
            <Trans id="t_YqKh" />
          </ConfirmationButton>
        </Stack>
      ))}
      <Button
        data-element-id="agents-editor-conversation-starter-add-button"
        onClick={() => {
          setState6((previousState6) => [
            ...previousState6,
            {
              id: uuidv4(),
              text: "",
            },
          ]);
        }}
        variant="link"
        weight="semibold"
        layout="rowCenter"
        gap="1"
      >
        <PlusIcon className="w-4 h-4" />
        <span>
          <Trans id="-7MTQz" />
        </span>
      </Button>
    </Stack>
  );
}
