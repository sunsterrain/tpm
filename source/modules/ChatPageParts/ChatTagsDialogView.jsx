import * as React from "react";
import { c$ } from "../ChatPage.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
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
      <Row
        mt="6"
        textAlign="start"
        textSize="sm"
        align="end"
        spaceX="2"
        className="sm:space-x-4"
      >
        <div className="grow">
          <Paragraph mb="2" weight="medium">
            <Trans id="n6bA7l" />
          </Paragraph>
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
      </Row>
    </AppDialog>
  );
}
