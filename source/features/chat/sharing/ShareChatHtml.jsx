import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.js";
import ReactMarkdown from "react-markdown";
import RemarkGfmRemarkGfm from "remark-gfm";
import { renderToStaticMarkup } from "react-dom/server";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { BorderedPre } from "../ui/BorderedPre.jsx";

function ShareChatHtml({ chatData }) {
  const getShareHTML = () =>
    chatData.messages
      .filter((message) => message.type !== "clear-context")
      .map((message) => {
        const role = message.role;
        return `<b>${role.charAt(0).toUpperCase() + role.slice(1)}</b>: ${message.role === "assistant" ? renderToStaticMarkup(<ReactMarkdown remarkPlugins={[RemarkGfmRemarkGfm]}>{getMessageText(message.content)}</ReactMarkdown>) : getMessageText(message.content) || ""}<br/>`;
      })
      .join("<br/>");
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="RFEi9f" /* Here is your chat transcript */ />:
      </Stack>
      <CopyAndDownloadButtons
        elementIdPrefix="share-html"
        getText={getShareHTML}
        mimeType="text/plain"
        fileName={`chat-${chatData.chatID}.html`}
        downloadLabel={<Trans id="7NkkFS" /* Download .html */ />}
      />
      <BorderedPre>{getShareHTML()}</BorderedPre>
    </div>
  );
}

export const ShareChatHtmlApi = {
  default: ShareChatHtml,
};
