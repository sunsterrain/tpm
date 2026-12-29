import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import { useEffect, useState } from "react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DemoMessageBubble } from "./ui/DemoMessageBubble.tsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function UserPromptBubble(props: TextProps) {
  return (
    <InlineRow
      gap="2"
      padding="3"
      fill="accent"
      transition="all"
      className="h-fit rounded-2xl"
      {...props}
    />
  );
}

function DemoUserAvatar(props: TextProps) {
  return <Text box="7" overflowHidden rounded="full" noShrink block {...props} />;
}

function PromptSkeletonLine(props: TextProps) {
  return <Text rounded="xl" transition="all" pulse className="h-2 bg-white/80" {...props} />;
}

function PromptSkeletonLineShort(props: TextProps) {
  return <Text rounded="xl" transition="all" pulse className="h-2 bg-white/90" {...props} />;
}

function AssistantNameRow(props: TextProps) {
  return (
    <InlineRow gap="1" tone="slateStrong" align="start" scale="sm" weight="semibold" {...props} />
  );
}

function AssistantLogo(props: TextProps) {
  return (
    <Text
      padding="0.5"
      box="7"
      fill="white"
      rounded="full"
      extraClassName="overflow-hidden"
      noShrink
      block
      {...props}
    />
  );
}

function ReplySkeletonLineFaint(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkFaint" className="h-2" {...props} />;
}

function ReplySkeletonLine(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkSoft" className="h-2" {...props} />;
}

export const AlternatingArrows = () => {
  const [side, setSide] = useState("left");
  useEffect(() => {
    const intervalID = setInterval(() => {
      setSide((previousText) => (previousText === "left" ? "right" : "left"));
    }, 1500);
    return () => clearInterval(intervalID);
  }, []);
  return (
    <CenteredRow fullWidth fullHeight padding="6">
      <DemoTextColumn>
        <UserPromptBubble w={side === "left" ? "2/3" : "1/2"}>
          <DemoUserAvatar>
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/testimonials/tonydinh.png"
            />
          </DemoUserAvatar>
          <DemoTextColumn gap="1">
            <PromptSkeletonLine
              w={side === "left" ? "2/3" : undefined}
              fullWidth={!(side === "left")}
            />
            <PromptSkeletonLineShort
              fullWidth={side === "left"}
              w={side === "left" ? undefined : "1/2"}
            />
          </DemoTextColumn>
        </UserPromptBubble>
        <AssistantNameRow>
          <Text
            rounded="full"
            padding="1"
            transition="all"
            fill={side === "left" ? "inkMid" : "white"}
            pulse={side === "left"}
          >
            <ChevronLeftIcon size="4" />
          </Text>
          <span>
            {side === "left" ? 1 : 2}
            {" / 2"}
          </span>
          <Text
            rounded="full"
            padding="1"
            transition="all"
            fill={side === "right" ? "inkMid" : "white"}
            pulse={side === "right"}
          >
            <ChevronRightIcon size="4" />
          </Text>
        </AssistantNameRow>
        <DemoMessageBubble mt="2">
          <AssistantLogo>
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/mistralai.png"
              alt="Mistral"
            />
          </AssistantLogo>
          <DemoTextColumn layout="start">
            <ReplySkeletonLineFaint
              w={side === "left" ? "2/3" : undefined}
              fullWidth={!(side === "left")}
            />
            <ReplySkeletonLine
              fullWidth={side === "left"}
              w={side === "left" ? undefined : "1/2"}
            />
            <Text
              skeleton
              rounded="full"
              fill="inkFaint"
              h="2"
              w={side === "left" ? "3/4" : undefined}
              fullWidth={!(side === "left")}
            />{" "}
          </DemoTextColumn>
        </DemoMessageBubble>
      </DemoTextColumn>
    </CenteredRow>
  );
};
