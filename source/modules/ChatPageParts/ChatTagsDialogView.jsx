import * as React from "react";
import { c$ } from "../ChatPage.jsx";
import { PromptTagsInput_f } from "../agents/PromptTagsInput.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
export function ChatTagsDialogView({
  chat,
  open,
  setOpen,
  onUpdateTags
}) {
  let [tags, setTags] = React.useState(chat?.tags || []),
    [suggestions] = c$([]);
  return React.useEffect(() => {
    setTags(chat?.tags || []);
  }, [chat]), <Dialog_f data-element-id={"chat-tags-dialog"} open={open} setOpen={setOpen} showCloseButton={false} hideOverflow={false} wide={true}>
        {<div className={"mt-6 text-start text-sm flex items-end space-x-2 sm:space-x-4"}>
            {<div className={"grow"}>
                {[<p className={"mb-2 font-medium"}>
                    {<Trans id={"n6bA7l"} />}
                  </p>, chat ? <PromptTagsInput_f data-element-id={"chat-tags-input"} allowNew={true} tags={tags} setTags={t => {
          onUpdateTags(chat.id, t), setTags(t);
        }} suggestions={suggestions} /> : null]}
              </div>}
          </div>}
      </Dialog_f>;
}
