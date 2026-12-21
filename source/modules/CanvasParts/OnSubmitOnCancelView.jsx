import * as React from "react";
import { useLexicalComposerContext, markSelection, ChatUtilitiesApi, LinguiCore, LinguiReact } from "../Canvas.jsx";
export const OnSubmitOnCancelView = ({
  onSubmit,
  onCancel
}) => {
  let [i, l] = (0, React.useState)(""),
    [lexicalComposerContext] = useLexicalComposerContext(),
    inputRef = (0, React.useRef)(null);
  return (0, React.useEffect)(() => (inputRef.current?.focus(), markSelection(lexicalComposerContext, e => {
    e.forEach(e => {
      e.style.zIndex = 1, e.classList.add("fake-highlight");
    });
  })), [lexicalComposerContext]), <form onSubmit={t => {
    t.preventDefault(), onSubmit(i);
  }} className={"flex h-9 w-full min-w-0 gap-2"}>
          {[<input ref={inputRef} value={i} type={"text"} onChange={e => l(e.target.value)} className={(0, ChatUtilitiesApi.joinClassNames)("relative p-0 px-2 block min-w-0 flex-1 rounded-md border-0 text-gray-900 placeholder:text-gray-400 resize-none bg-transparent dark:text-white main-chat-input focus:ring-0")} placeholder={LinguiCore.f._({
      id: "9oAIYm"
    })} />, <div className={"flex justify-end gap-2 shrink-0"}>
              {[<button className={"whitespace-nowrap text-sm font-semibold relative flex gap-1 items-center rounded-md bg-blue-600 px-2.5 py-1 text-white hover:bg-blue-700 focus:z-10 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-500 dark:focus-visible:ring-offset-gray-900"}>
                  {<LinguiReact.O id={"p1BFMF"} />}
                </button>, <button type={"button"} onClick={onCancel} className={"text-red-500 hover:underline text-sm font-semibold"}>
                  {<LinguiReact.O id={"dEgA5A"} />}
                </button>]}
            </div>]}
        </form>;
};
