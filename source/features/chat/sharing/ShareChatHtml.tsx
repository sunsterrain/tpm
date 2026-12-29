import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.tsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.ts";
import { Markdown } from "../../../shared/ui/Markdown.tsx";
import RemarkGfmRemarkGfm from "remark-gfm";
import { renderToStaticMarkup } from "react-dom/server";

import { BorderedPre } from "../ui/BorderedPre.tsx";
import type { Message } from "../../../shared/types";

function ShareChatHtml({ chatData }: { chatData?: any }) {
  const getShareHTML = () =>
    chatData.messages
      .filter((message: Message) => message.type !== "clear-context")
      .map((message: Message) => {
        const role = message.role;
        return `<b>${role.charAt(0).toUpperCase() + role.slice(1)}</b>: ${message.role === "assistant" ? renderToStaticMarkup(<Markdown remarkPlugins={[RemarkGfmRemarkGfm]}>{getMessageText(message.content)}</Markdown>) : getMessageText(message.content) || ""}<br/>`;
      })
      .join("<br/>");
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="Here is your chat transcript" />:
      </div>
      <CopyAndDownloadButtons
        elementIdPrefix="share-html"
        getText={getShareHTML}
        mimeType="text/plain"
        fileName={`chat-${chatData.chatID}.html`}
        downloadLabel={<Trans id="Download .html" />}
      />
      <BorderedPre>{getShareHTML()}</BorderedPre>
    </div>
  );
}

export const ShareChatHtmlApi = {
  default: ShareChatHtml,
};
