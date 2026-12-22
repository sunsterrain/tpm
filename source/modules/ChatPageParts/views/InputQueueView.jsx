import { Stack } from "../../components/ui/Stack.jsx";
import {
  ReactIconsStrokePack_O,
  MessageCheckIcon,
  MessagePauseIcon,
} from "../../icons/ReactIconsStrokePack.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../../ChatUtilities.jsx";
export function InputQueueView({ inputQueue }) {
  return (
    <div className="bg-gray-100 dark:bg-gray-700 dark:text-gray-200 text-gray-900 p-4 shadow-md rounded-md space-y-2 max-w-[200px]">
      <Stack layout="row" align="center" justify="between" gap="2">
        <Stack
          weight="semibold"
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="text-gray-500"
        >
          <ReactIconsStrokePack_O className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" />
          </span>
        </Stack>
      </Stack>
      {inputQueue.map((item, index) => (
        <div
          className="my-1 py-1 px-2 rounded border border-gray-200 truncate text-sm bg-white dark:bg-gray-900 dark:border-gray-700"
          key={index}
        >
          {0 === index ? (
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
