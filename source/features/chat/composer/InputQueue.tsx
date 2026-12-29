import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { TimelineEventIcon } from "../../../shared/icons/TimelineEventIcon.tsx";
import { MessageCheckIcon, MessagePauseIcon } from "../../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { getMessageText } from "../conversation/messageText.ts";
import { Box } from "../../../shared/ui/Box.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function QueueCard(props: StackProps) {
  return (
    <Box
      fill="grayDim"
      space="2"
      padding="4"
      rounded="md"
      shadow="md"
      className="dark:text-gray-200 text-gray-900 max-w-[200px]"
      {...props}
    />
  );
}

function QueueRow(props: ComponentProps<typeof Row>) {
  return <Row weight="semibold" justify="start" gap="2" tone="captionGray" {...props} />;
}

function QueuedMessage(props: StackProps) {
  return (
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
      {...props}
    />
  );
}

export function InputQueue({ inputQueue }: { inputQueue: any[] }) {
  return (
    <QueueCard>
      <SplitRow gap="2">
        <QueueRow>
          <TimelineEventIcon className="w-5 h-5" />
          <span>
            <Trans id="b24kPi" /* Queue */ />
          </span>
        </QueueRow>
      </SplitRow>
      {inputQueue.map((item, index) => (
        <QueuedMessage key={index}>
          {index === 0 ? (
            <MessageCheckIcon className="w-4 h-4 inline" />
          ) : (
            <MessagePauseIcon className="w-4 h-4 inline" />
          )}{" "}
          {getMessageText(item.content)}
        </QueuedMessage>
      ))}
    </QueueCard>
  );
}
