import * as ReactJsxRuntimePackage from "react/jsx-runtime";
const ReactJsxRuntimeImport = ReactJsxRuntimePackage;
import * as LinguiReactPackage from "@lingui/react";
const LinguiReactImport = {
  T: LinguiReactPackage["I18nProvider"],
  O: LinguiReactPackage["Trans"],
  z: LinguiReactPackage["useLingui"]
};
import * as LinguiCorePackage from "@lingui/core";
const LinguiCoreImport = {
  f: LinguiCorePackage["i18n"]
};
import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import * as ReactMarkdownPackage from "react-markdown";
const ReactMarkdownImport = {
  f: ReactMarkdownPackage["default"]
};
import * as RemarkGfmPackage from "remark-gfm";
const RemarkGfmImport = {
  f: RemarkGfmPackage["default"]
};
import * as ReactDomServerPackage from "react-dom/server";
const ReactDomServerImport = ReactDomServerPackage;
let ShareChatHtmlApi;
var ReactJsxRuntime = ReactJsxRuntimeImport,
  LinguiReact = LinguiReactImport,
  LinguiCore = LinguiCoreImport,
  React = ReactImport,
  ChatUtilitiesApi = ChatUtilitiesApiImport,
  ReactMarkdown = ReactMarkdownImport,
  RemarkGfm = RemarkGfmImport,
  ReactDomServer = ReactDomServerImport;
ShareChatHtmlApi = {
  default: function ({
    chatData
  }) {
    let [u, c] = (0, React.useState)(false),
      d = () => chatData.messages.filter(e => "clear-context" !== e.type).map(e => {
        var n;
        return `<b>${(n = e.role).charAt(0).toUpperCase() + n.slice(1)}</b>: ${"assistant" === e.role ? (0, ReactDomServer.renderToStaticMarkup)(<ReactMarkdown.f remarkPlugins={[RemarkGfm.f]}>{(0, ChatUtilitiesApi.getMessageText)(e.content)}</ReactMarkdown.f>) : (0, ChatUtilitiesApi.getMessageText)(e.content) || ""}<br/>`;
      }).join("<br/>");
    return <div>
        {[<div className={"text-center font-semibold my-5"}>
            {[<LinguiReact.O id={"RFEi9f"} />, ":"]}
          </div>, <div className={"text-center space-x-2"}>
            {[<button data-element-id={"share-html-copy-button"} onClick={() => {
          navigator.clipboard.writeText(d()), c(true), setTimeout(() => {
            c(false);
          }, 2e3);
        }} className={"rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"}>
                {u ? LinguiCore.f._({
            id: "PiH3UR"
          }) : LinguiCore.f._({
            id: "EXTouI"
          })}
              </button>, <button data-element-id={"share-html-download-button"} onClick={() => {
          let t = window.document.createElement("a");
          t.setAttribute("href", "data:text/plain;charset=utf-8," + encodeURIComponent(d())), t.setAttribute("download", `chat-${chatData.chatID}.html`), t.click();
        }} className={"rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"}>
                {<LinguiReact.O id={"7NkkFS"} />}
              </button>]}
          </div>, <pre className={"bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]"}>
            {d()}
          </pre>]}
      </div>;
  }
};
export { ShareChatHtmlApi };
