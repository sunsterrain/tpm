import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import {
  ReactIconsStrokePack_O,
  MessageCheckIcon,
  MessagePauseIcon,
} from "../../icons/ReactIconsStrokePack.jsx";
import { Trans } from "@lingui/react";
import { getMessageText } from "../../ChatUtilities.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function InputQueue({ inputQueue }) {
  return (
    <Box
      fill="grayDim"
      space="2"
      padding="4"
      rounded="md"
      shadow="md"
      className="dark:text-gray-200 text-gray-900 max-w-[200px]"
    >
      <SplitRow gap="2">
        <Row weight="semibold" justify="start" gap="2" tone="captionGray">
          <ReactIconsStrokePack_O className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" /* Queue */ />
          </span>
        </Row>
      </SplitRow>
      {inputQueue.map((item, index) => (
        <Box
          line="gray"
          rounded="base"
          textSize="sm"
          my="1"
          px="2"
          py="1"
          bordered
          truncate
          fill="white"
          className="dark:bg-gray-900"
          key={index}
        >
          {index === 0 ? (
            <MessageCheckIcon className="w-4 h-4 inline" />
          ) : (
            <MessagePauseIcon className="w-4 h-4 inline" />
          )}{" "}
          {getMessageText(item.content)}
        </Box>
      ))}
    </Box>
  );
}
