import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";
import { useEffect, useState } from "react";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DemoMessageBubble } from "./ui/DemoMessageBubble.tsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.tsx";
import {
  AssistantLogo,
  AssistantNameRow,
  DemoUserAvatar,
  PromptSkeletonLine,
  PromptSkeletonLineShort,
  ReplySkeletonLine,
  ReplySkeletonLineFaint,
  UserPromptBubble,
} from "./AlternatingArrowsElements.tsx";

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
