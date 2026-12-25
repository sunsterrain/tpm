import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { useEffect, useState } from "react";
import { ArrowRightFromFrameIcon } from "../../shared/icons/ArrowRightFromFrameIcon.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { RoundAvatar } from "../../shared/ui/common/RoundAvatar.jsx";
import { CoverImage } from "../../shared/ui/common/CoverImage.jsx";
import { DemoMessageBubble } from "../../shared/ui/text/DemoMessageBubble.jsx";
import { DemoPromptBubble } from "../../shared/ui/text/DemoPromptBubble.jsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.jsx";
import { FullSizeSprite } from "../../shared/ui/icons/FullSizeSprite.jsx";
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
    }, 1e3);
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
        <Trans id="4naYOx" /* Multi-model response */ />{" "}
        <ChevronDownIcon className="w-3 h-3" />
      </InlineRow>
      <InlineRow gap="3">
        {items.map((item, index) => (
          <ComparisonAnswerColumn key={index}>
            <Text position="relative">
              <ComparisonAvatar
                className={joinClassNames(
                  "transition-transform duration-300",
                  activeIndex === index
                    ? "ring-1 ring-green-500 ring-offset-2 scale-125"
                    : "scale-100",
                )}
              >
                <CoverImage
                  loading="lazy"
                  decoding="async"
                  src={item.logo}
                  alt={item.model}
                />
              </ComparisonAvatar>
              {activeIndex === index ? (
                <PingRing edges="all" className="bg-green-400" />
              ) : null}
            </Text>
          </ComparisonAnswerColumn>
        ))}
        <ComparisonDivider />
        <RoundIconSlot className="ring-1 ring-slate-900/10">
          <ArrowRightFromFrameIcon className="w-4 h-4 shrink-0" />
        </RoundIconSlot>
      </InlineRow>
      <DemoMessageBubble>
        <ComparisonModelLogo>
          <img
            loading="lazy"
            decoding="async"
            src={items[activeIndex].logo}
            alt={items[activeIndex].model}
            className={`transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          />
        </ComparisonModelLogo>
        <DemoTextColumn layout="start">
          <span
            className={`text-xs text-slate-600 font-medium tracking-tight transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            {items[activeIndex].model}
          </span>
          <Text
            skeleton
            rounded="full"
            fill="inkFaint"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames("h-2", items[activeIndex].bars[0])}
          />
          <Text
            skeleton
            rounded="full"
            fill="inkSoft"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames("h-2", items[activeIndex].bars[1])}
          />
          <Text
            skeleton
            rounded="full"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames(
              "h-2 bg-slate-900/15",
              items[activeIndex].bars[2],
            )}
          />
        </DemoTextColumn>
      </DemoMessageBubble>
    </InlineRowColumn>
  );
}
