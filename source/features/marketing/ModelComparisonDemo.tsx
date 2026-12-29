import { Box } from "../../shared/ui/Box.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { useEffect, useState } from "react";
import { ArrowRightFromFrameIcon } from "../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { RoundAvatar } from "./ui/RoundAvatar.tsx";
import { CoverImage } from "../../shared/ui/common/CoverImage.tsx";
import { DemoMessageBubble } from "./ui/DemoMessageBubble.tsx";
import { DemoPromptBubble } from "./ui/DemoPromptBubble.tsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.tsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";
import { PingRing } from "../../shared/ui/text/PingRing.tsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function InlineRowColumn(props: StackProps) {
  return <Column cursor="default" padding="6" textSize="sm" gap="4" fullHeight {...props} />;
}

function ComparisonAnswerColumn(props: TextProps) {
  return <Text flex column gap="2" position="relative" {...props} />;
}

function ComparisonAvatar({
  selected,
  ...props
}: Omit<TextProps, "selected"> & { selected: boolean }) {
  return (
    <Text
      box="8"
      noShrink
      block
      rounded="full"
      position="relative"
      layer="10"
      overflowHidden
      className={selected ? "ring-1 ring-green-500 ring-offset-2 scale-125" : "scale-100"}
      {...props}
    />
  );
}

function ComparisonDivider(props: TextProps) {
  return <Text block fill="inkSoft" fullHeight className="w-px" {...props} />;
}

function ComparisonModelLogo(props: TextProps) {
  return <Text box="4" rounded="full" extraClassName="overflow-hidden" noShrink block {...props} />;
}

export function ModelComparisonDemo() {
  const items = [
    {
      model: "GPT 5",
      logo: "https://custom.typingmind.com/assets/models/gpt-4.webp",
      bars: ["w-2/3", "w-full", "w-1/2"],
    },
    {
      model: "Grok 4",
      logo: "https://custom.typingmind.com/assets/models/grok.png",
      bars: ["w-1/2", "w-3/4", "w-full"],
    },
    {
      model: "Claude 4 Sonnet",
      logo: "https://custom.typingmind.com/assets/models/claude.webp",
      bars: ["w-full", "w-1/2", "w-2/3"],
    },
    {
      model: "Gemini 2.5 Pro",
      logo: "https://custom.typingmind.com/assets/models/gemini.png",
      bars: ["w-3/4", "w-full", "w-1/3"],
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const intervalID = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setActiveIndex((previousCount) => (previousCount + 1) % items.length);
        setIsVisible(true);
      }, 150);
    }, 1000);
    return () => clearInterval(intervalID);
  }, [items.length]);
  return (
    <InlineRowColumn>
      <InlineRow gap="2" scale="sm" tone="captionSlate">
        <RoundAvatar>
          <FullSizeSprite src="/assets/ai-characters/realistic-portraits.png" />
        </RoundAvatar>
        <DemoPromptBubble nowrap>
          <Trans id="38qqRe" /* build an MVP for this idea */ />
        </DemoPromptBubble>
      </InlineRow>
      <InlineRow gap="2" scale="xs" tone="captionSlate">
        <Trans id="4naYOx" /* Multi-model response */ /> <ChevronDownIcon size="3" />
      </InlineRow>
      <InlineRow gap="3">
        {items.map((item, index) => (
          <ComparisonAnswerColumn key={index}>
            <Text position="relative">
              <ComparisonAvatar
                transition="transform"
                duration="300"
                selected={activeIndex === index}
              >
                <CoverImage loading="lazy" decoding="async" src={item.logo} alt={item.model} />
              </ComparisonAvatar>
              {activeIndex === index ? <PingRing edges="all" fill="green-400" /> : null}
            </Text>
          </ComparisonAnswerColumn>
        ))}
        <ComparisonDivider />
        <RoundIconSlot ring="1" className="ring-slate-900/10">
          <ArrowRightFromFrameIcon size="4" noShrink />
        </RoundIconSlot>
      </InlineRow>
      <DemoMessageBubble>
        <ComparisonModelLogo>
          <Box
            as="img"
            loading="lazy"
            decoding="async"
            src={items[activeIndex].logo}
            alt={items[activeIndex].model}
            transition="opacity"
            duration="300"
            opacity={isVisible ? "full" : "none"}
          />
        </ComparisonModelLogo>
        <DemoTextColumn layout="start">
          <Text
            tone="captionSlate"
            scale="xs"
            weight="medium"
            transition="opacity"
            tracking="tight"
            duration="300"
            opacity={isVisible ? "full" : "none"}
          >
            {items[activeIndex].model}
          </Text>
          <Text
            skeleton
            rounded="full"
            fill="inkFaint"
            opacity={isVisible ? "full" : "none"}
            h="2"
            className={items[activeIndex].bars[0]}
          />
          <Text
            skeleton
            rounded="full"
            fill="inkSoft"
            opacity={isVisible ? "full" : "none"}
            h="2"
            className={items[activeIndex].bars[1]}
          />
          <Text
            skeleton
            rounded="full"
            opacity={isVisible ? "full" : "none"}
            h="2"
            className={joinClassNames("bg-slate-900/15", items[activeIndex].bars[2])}
          />
        </DemoTextColumn>
      </DemoMessageBubble>
    </InlineRowColumn>
  );
}
