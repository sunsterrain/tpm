import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { getMessageText } from "../ChatUtilities.jsx";
import ReactMarkdownReactMarkdown from "react-markdown";
import RemarkGfmRemarkGfm from "remark-gfm";
import * as ReactDomServer from "react-dom/server";
let ShareChatHtmlApi;
function ShareChatHtml({ chatData }) {
  let [u, c] = React.useState(false),
    d = () =>
      chatData.messages
        .filter((e) => "clear-context" !== e.type)
        .map((e) => {
          var n;
          return `<b>${(n = e.role).charAt(0).toUpperCase() + n.slice(1)}</b>: ${"assistant" === e.role ? (0, ReactDomServer.renderToStaticMarkup)(<ReactMarkdownReactMarkdown remarkPlugins={[RemarkGfmRemarkGfm]}>{getMessageText(e.content)}</ReactMarkdownReactMarkdown>) : getMessageText(e.content) || ""}<br/>`;
        })
        .join("<br/>");
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="RFEi9f" />:
      </div>
      <div className="text-center space-x-2">
        <button
          data-element-id="share-html-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(d());
            c(true);
            setTimeout(() => {
              c(false);
            }, 2e3);
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          {u
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </button>
        <button
          data-element-id="share-html-download-button"
          onClick={() => {
            let t = window.document.createElement("a");
            t.setAttribute(
              "href",
              "data:text/plain;charset=utf-8," + encodeURIComponent(d()),
            );
            t.setAttribute("download", `chat-${chatData.chatID}.html`);
            t.click();
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          <Trans id="7NkkFS" />
        </button>
      </div>
      <pre className="bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]">
        {d()}
      </pre>
    </div>
  );
}
ShareChatHtmlApi = {
  default: ShareChatHtml,
};
export { ShareChatHtmlApi };
