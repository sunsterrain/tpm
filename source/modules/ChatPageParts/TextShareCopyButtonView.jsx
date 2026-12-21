import * as React from "react";
import { ChatUtilitiesApi, Translation, Locale } from "../ChatPage.jsx";
export function TextShareCopyButtonView({
  chatData
}) {
  let [t, s] = (0, React.useState)(false),
    a = () => (0, ChatUtilitiesApi.q$)(chatData.messages);
  return <div>
      {[<div className={"text-center font-semibold my-5"}>
          {<Translation.O id={"AfcPqM"} />}
        </div>, <div className={"text-center space-x-2"}>
          {[<button data-element-id={"text-share-copy-button"} onClick={() => {
        navigator.clipboard.writeText(a()), s(true), setTimeout(() => {
          s(false);
        }, 2e3);
      }} className={"rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"}>
              {t ? Locale.f._({
          id: "PiH3UR"
        }) : Locale.f._({
          id: "EXTouI"
        })}
            </button>, <button data-element-id={"text-share-download-button"} onClick={() => {
        let t = window.document.createElement("a");
        t.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(a())), t.setAttribute("download", `chat-${chatData.chatID}.md`), t.click();
      }} className={"rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"}>
              {<Translation.O id={"zQtsZm"} />}
            </button>]}
        </div>, <pre className={"bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]"}>
          {a()}
        </pre>]}
    </div>;
}
