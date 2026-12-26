import { Box } from "../../../shared/ui/Box.jsx";
import { useEffect, useState } from "react";
import { useChatUniqueTags } from "../history/chatListPreferences.ts";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { CurrentTagsRow } from "./CurrentTagsRow.jsx";

export function ChatTagsDialog({ chat, open, setOpen, onUpdateTags }) {
  const [tags, setTags] = useState(chat?.tags || []);
  const [suggestions] = useChatUniqueTags([]);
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
      size="lg"
    >
      <CurrentTagsRow>
        <Box growToFill>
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
        </Box>
      </CurrentTagsRow>
    </AppDialog>
  );
}
