import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { getMessageText } from "../ChatUtilities.jsx";
import ReactMarkdown from "react-markdown";
import RemarkGfmRemarkGfm from "remark-gfm";
import { renderToStaticMarkup } from "react-dom/server";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/ui/PillButton.jsx";
import { BorderedPre } from "../components/common/BorderedPre.jsx";
function ShareChatHtml({ chatData }) {
  const [isCopied, setIsCopied] = useState(false);
  const getShareHTML = () =>
    chatData.messages
      .filter((message) => message.type !== "clear-context")
      .map((message) => {
        let role;
        role = message.role;
        return `<b>${role.charAt(0).toUpperCase() + role.slice(1)}</b>: ${message.role === "assistant" ? renderToStaticMarkup(<ReactMarkdown remarkPlugins={[RemarkGfmRemarkGfm]}>{getMessageText(message.content)}</ReactMarkdown>) : getMessageText(message.content) || ""}<br/>`;
      })
      .join("<br/>");
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="RFEi9f" /* Here is your chat transcript */ />:
      </Stack>
      <Stack textAlign="center" spaceX="2">
        <PillButton
          data-element-id="share-html-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(getShareHTML());
            setIsCopied(true);
            setTimeout(() => {
              setIsCopied(false);
            }, 2e3);
          }}
        >
          {isCopied
            ? i18n._({
                id: "PiH3UR" /* Copied! */,
              })
            : i18n._({
                id: "EXTouI" /* Copy Content */,
              })}
        </PillButton>
        <PillButton
          data-element-id="share-html-download-button"
          onClick={() => {
            const element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:text/plain;charset=utf-8," +
                encodeURIComponent(getShareHTML()),
            );
            element.setAttribute("download", `chat-${chatData.chatID}.html`);
            element.click();
          }}
        >
          <Trans id="7NkkFS" /* Download .html */ />
        </PillButton>
      </Stack>
      <BorderedPre>{getShareHTML()}</BorderedPre>
    </div>
  );
}
const ShareChatHtmlApi = {
  default: ShareChatHtml,
};
export { ShareChatHtmlApi };
