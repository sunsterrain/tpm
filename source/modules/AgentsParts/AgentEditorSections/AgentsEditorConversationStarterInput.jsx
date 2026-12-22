import { Stack } from "../../components/ui/Stack.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { Trans } from "@lingui/react";
export function AgentsEditorConversationStarterInput({
  _,
  flag,
  index,
  isUpdating,
  item,
  setState6,
}) {
  return (
    <Stack layout="row" align="center" justify="between" gap="2">
      <input
        data-element-id="agents-editor-conversation-starter-input"
        data-element-key={item.id}
        type="text"
        placeholder={_({
          id: "Xuxz6A",
        })}
        className="w-full border border-gray-300 dark:border-gray-500 dark:focus:border-blue-500 rounded-md shadow-sm py-2 px-3 text-base leading-6 focus:outline-none focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out dark:bg-zinc-700"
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
  );
}
