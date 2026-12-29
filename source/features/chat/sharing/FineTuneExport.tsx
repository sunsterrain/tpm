import { JsonExportView } from "../conversation/JsonExportView.tsx";
import * as Lodash from "lodash";
import { Trans } from "@lingui/react";
import type { Message } from "../../../shared/types";

export function FineTuneExport({ chatData }: { chatData: any }) {
  const getJson = () =>
    JSON.stringify({
      messages: chatData.messages.map((message: Message) =>
        Lodash.default.pick(message, ["role", "content", "function_call", "name"]),
      ),
    });
  return (
    <JsonExportView
      title={<Trans id="_hc_Aq" /* Here is your messages in JSON: */ />}
      elementIdPrefix="share-fine-tune"
      getText={getJson}
      fileName={`messages-${chatData.chatID}.json`}
    />
  );
}
