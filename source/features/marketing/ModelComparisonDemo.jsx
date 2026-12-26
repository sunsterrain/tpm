import { Box } from "../../shared/ui/Box.jsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { useEffect, useState } from "react";
import { ArrowRightFromFrameIcon } from "../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { RoundAvatar } from "./ui/RoundAvatar.jsx";
import { CoverImage } from "../../shared/ui/common/CoverImage.jsx";
import { DemoMessageBubble } from "./ui/DemoMessageBubble.jsx";
import { DemoPromptBubble } from "./ui/DemoPromptBubble.jsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.jsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.jsx";
import { PingRing } from "../../shared/ui/text/PingRing.jsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.jsx";
import {
  ComparisonAnswerColumn,
  ComparisonAvatar,
  ComparisonDivider,
  ComparisonModelLogo,
  InlineRowColumn,
} from "./ModelComparisonDemoElements.jsx";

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
