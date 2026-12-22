import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import {
  ReactIconsStrokePack_O,
  MessageCheckIcon,
  MessagePauseIcon,
} from "../../icons/ReactIconsStrokePack.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../../ChatUtilities.jsx";
export function InputQueue({ inputQueue }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 dark:text-gray-200 text-gray-900 p-4 shadow-md rounded-md space-y-2 max-w-[200px]">
      <SplitRow gap="2">
        <Row
          weight="semibold"
          justify="start"
          gap="2"
          className="text-gray-500"
        >
          <ReactIconsStrokePack_O className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" /* Queue */ />
          </span>
        </Row>
      </SplitRow>
      {inputQueue.map((item, index) => (
        <div
          className="my-1 py-1 px-2 rounded border border-gray-200 truncate text-sm bg-white dark:bg-gray-900 dark:border-gray-700"
          key={index}
        >
          {index === 0 ? (
            <MessageCheckIcon className="w-4 h-4 inline" />
          ) : (
            <MessagePauseIcon className="w-4 h-4 inline" />
          )}{" "}
          {getMessageText(item.content)}
        </div>
      ))}
    </div>
  );
}
