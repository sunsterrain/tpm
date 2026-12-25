import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useEffect, useState } from "react";
import { ArrowRightFromFrameIcon } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { Column } from "../components/ui/Column.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { RoundAvatar } from "../components/common/RoundAvatar.jsx";
import { CoverImage } from "../components/common/CoverImage.jsx";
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
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  useEffect(() => {
    const setIntervalResult = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCount((previousCount) => (previousCount + 1) % items.length);
        setIsVisible(true);
      }, 150);
    }, 1e3);
    return () => clearInterval(setIntervalResult);
  }, [items.length]);
  return (
    <Column cursor="default" padding="6" textSize="sm" gap="4" fullHeight>
      <InlineRow gap="2" scale="sm" tone="captionSlate">
        <RoundAvatar>
          <SpriteImage
            src="/assets/ai-characters/realistic-portraits.png"
            className="block w-full h-full"
          />
        </RoundAvatar>
        <Text
          flex
          leading="none"
          weight="medium"
          px="2.5"
          py="1.5"
          nowrap
          extraClassName="bg-blue-600 text-white"
          rounded="full"
          scale="xs"
        >
          <Trans id="38qqRe" /* build an MVP for this idea */ />
        </Text>
      </InlineRow>
      <InlineRow gap="2" scale="xs" tone="captionSlate">
        <Trans id="4naYOx" /* Multi-model response */ />{" "}
        <ChevronDownIcon className="w-3 h-3" />
      </InlineRow>
      <InlineRow gap="3">
        {items.map((item, index) => (
          <Text flex column gap="2" position="relative" key={index}>
            <Text position="relative">
              <Text
                box="8"
                noShrink
                block
                rounded="full"
                position="relative"
                layer="10"
                overflowHidden
                className={joinClassNames(
                  "transition-transform duration-300",
                  count === index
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
              </Text>
              {count === index ? (
                <Text
                  layout="inlineFlex"
                  rounded="full"
                  position="absolute"
                  fullWidth
                  edges="all"
                  opacity="dim"
                  ping
                  fullHeight
                  className="bg-green-400"
                />
              ) : null}
            </Text>
          </Text>
        ))}
        <Text block fill="inkSoft" fullHeight className="w-px" />
        <Text
          layout="row"
          box="8"
          rounded="full"
          justify="center"
          className="ring-1 ring-slate-900/10"
        >
          <ArrowRightFromFrameIcon className="w-4 h-4 shrink-0" />
        </Text>
      </InlineRow>
      <Text
        padding="3"
        fullWidth
        flex
        alignItems="start"
        gap="2"
        grow
        extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
      >
        <Text
          box="4"
          rounded="full"
          extraClassName="overflow-hidden"
          noShrink
          block
        >
          <img
            loading="lazy"
            decoding="async"
            src={items[count].logo}
            alt={items[count].model}
            className={`transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          />
        </Text>
        <Text fullWidth layout="start" flex gap="2" column>
          <span
            className={`text-xs text-slate-600 font-medium tracking-tight transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            {items[count].model}
          </span>
          <Text
            skeleton
            rounded="full"
            fill="inkFaint"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames("h-2", items[count].bars[0])}
          />
          <Text
            skeleton
            rounded="full"
            fill="inkSoft"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames("h-2", items[count].bars[1])}
          />
          <Text
            skeleton
            rounded="full"
            opacity={isVisible ? "full" : "none"}
            className={joinClassNames(
              "h-2 bg-slate-900/15",
              items[count].bars[2],
            )}
          />
        </Text>
      </Text>
    </Column>
  );
}
