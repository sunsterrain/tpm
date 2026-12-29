import { Box } from "../../../shared/ui/Box.tsx";
import { useEffect, useState } from "react";
import { useChatUniqueTags } from "../history/chatListPreferences.ts";
import { PromptTagsInput } from "../../agents/PromptTagsInput.tsx";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { Chat } from "../../../shared/types";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

function CurrentTagsRow(props: ComponentProps<typeof Row>) {
  return (
    <Row
      mt="6"
      textAlign="start"
      textSize="sm"
      align="end"
      spaceX="2"
      className="sm:space-x-4"
      {...props}
    />
  );
}

interface ChatTagsDialogProps {
  chat: Chat;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onUpdateTags: (id: string, tags: (string | { name: string; id: string })[]) => void;
}

export function ChatTagsDialog({ chat, open, setOpen, onUpdateTags }: ChatTagsDialogProps) {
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
              setTags={(tags: any) => {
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
