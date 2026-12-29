import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { useChatUniqueTags } from "../history/chatListPreferences.ts";
import { PromptTagsInput } from "../../agents/PromptTagsInput.tsx";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import type { Chat } from "../../../shared/types";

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
      <div className="flex items-end mt-6 text-start text-sm space-x-2 sm:space-x-4">
        <div className="grow">
          <p className="mb-2 font-medium">
            <Trans id="Tags:" />
          </p>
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
        </div>
      </div>
    </AppDialog>
  );
}
