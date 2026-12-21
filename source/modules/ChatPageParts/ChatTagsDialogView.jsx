import * as React from "react";
import { c$, DialogApi, Translation, PromptTagsInputApi } from "../ChatPage.jsx";
export function ChatTagsDialogView({
  chat,
  open,
  setOpen,
  onUpdateTags
}) {
  let [tags, setTags] = (0, React.useState)(chat?.tags || []),
    [suggestions] = c$([]);
  return (0, React.useEffect)(() => {
    setTags(chat?.tags || []);
  }, [chat]), <DialogApi.f data-element-id={"chat-tags-dialog"} open={open} setOpen={setOpen} showCloseButton={false} hideOverflow={false} wide={true}>
        {<div className={"mt-6 text-start text-sm flex items-end space-x-2 sm:space-x-4"}>
            {<div className={"grow"}>
                {[<p className={"mb-2 font-medium"}>
                    {<Translation.O id={"n6bA7l"} />}
                  </p>, chat ? <PromptTagsInputApi.f data-element-id={"chat-tags-input"} allowNew={true} tags={tags} setTags={t => {
          onUpdateTags(chat.id, t), setTags(t);
        }} suggestions={suggestions} /> : null]}
              </div>}
          </div>}
      </DialogApi.f>;
}
