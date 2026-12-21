import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { getMessageText } from "../ChatUtilities.jsx";
import ReactMarkdownReactMarkdown from "react-markdown";
import RemarkGfmRemarkGfm from "remark-gfm";
import * as ReactDomServer from "react-dom/server";
import { PillButton } from "../components/buttons/PrimaryButtons.jsx";
let ShareChatHtmlApi;
function ShareChatHtml({ chatData }) {
  let [flag, setFlag] = React.useState(false),
    callback = () =>
      chatData.messages
        .filter((message) => "clear-context" !== message.type)
        .map((item) => {
          var role;
          return `<b>${(role = item.role).charAt(0).toUpperCase() + role.slice(1)}</b>: ${"assistant" === item.role ? (0, ReactDomServer.renderToStaticMarkup)(<ReactMarkdownReactMarkdown remarkPlugins={[RemarkGfmRemarkGfm]}>{getMessageText(item.content)}</ReactMarkdownReactMarkdown>) : getMessageText(item.content) || ""}<br/>`;
        })
        .join("<br/>");
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="RFEi9f" />:
      </div>
      <div className="text-center space-x-2">
        <PillButton
          data-element-id="share-html-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setFlag(true);
            setTimeout(() => {
              setFlag(false);
            }, 2e3);
          }}
        >
          {flag
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </PillButton>
        <PillButton
          data-element-id="share-html-download-button"
          onClick={() => {
            let element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:text/plain;charset=utf-8," + encodeURIComponent(callback()),
            );
            element.setAttribute("download", `chat-${chatData.chatID}.html`);
            element.click();
          }}
        >
          <Trans id="7NkkFS" />
        </PillButton>
      </div>
      <pre className="bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]">
        {callback()}
      </pre>
    </div>
  );
}
ShareChatHtmlApi = {
  default: ShareChatHtml,
};
export { ShareChatHtmlApi };
