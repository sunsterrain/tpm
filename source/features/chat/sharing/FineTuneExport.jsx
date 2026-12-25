import { JsonExportView } from "../conversation/JsonExportView.jsx";
import * as Lodash from "lodash";
import { Trans } from "@lingui/react";

export function FineTuneExport({ chatData }) {
  const getJson = () =>
    JSON.stringify({
      messages: chatData.messages.map((message) =>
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
