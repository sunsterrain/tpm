import * as React from "react";
import { c$ } from "../ChatPage.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
export function ChatTagsDialogView({ chat, open, setOpen, onUpdateTags }) {
  let [tags, setTags] = React.useState(chat?.tags || []),
    [suggestions] = c$([]);
  React.useEffect(() => {
    setTags(chat?.tags || []);
  }, [chat]);
  return (
    <AppDialog
      data-element-id="chat-tags-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      hideOverflow={false}
      wide={true}
    >
      <div className="mt-6 text-start text-sm flex items-end space-x-2 sm:space-x-4">
        <div className="grow">
          <Text as="p" weight="medium" className="mb-2">
            <Trans id="n6bA7l" />
          </Text>
          {chat ? (
            <PromptTagsInput
              data-element-id="chat-tags-input"
              allowNew={true}
              tags={tags}
              setTags={(tags2) => {
                onUpdateTags(chat.id, tags2);
                setTags(tags2);
              }}
              suggestions={suggestions}
            />
          ) : null}
        </div>
      </div>
    </AppDialog>
  );
}
