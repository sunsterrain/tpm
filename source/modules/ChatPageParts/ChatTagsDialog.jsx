import { useEffect, useState } from "react";
import { c$ } from "../ChatPage.jsx";
import { PromptTagsInput } from "../agents/PromptTagsInput.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
export function ChatTagsDialog({ chat, open, setOpen, onUpdateTags }) {
  const [tags, setTags] = useState(chat?.tags || []);
  const [suggestions] = c$([]);
  useEffect(() => {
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
            <Trans id="n6bA7l" /* Tags: */ />
          </Paragraph>
          {chat ? (
            <PromptTagsInput
              data-element-id="chat-tags-input"
              allowNew={true}
              tags={tags}
              setTags={(tags) => {
                onUpdateTags(chat.id, tags);
                setTags(tags);
              }}
              suggestions={suggestions}
            />
          ) : null}
        </div>
      </Row>
    </AppDialog>
  );
}
