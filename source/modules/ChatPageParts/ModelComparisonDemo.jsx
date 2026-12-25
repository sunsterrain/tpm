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
      <InlineRow gap="2" scale="sm" className="text-slate-600">
        <RoundAvatar>
          <SpriteImage
            src="/assets/ai-characters/realistic-portraits.png"
            className="block w-full h-full"
          />
        </RoundAvatar>
        <Text
          flex
          className="leading-none"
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
      <InlineRow gap="2" scale="xs" className="text-slate-600">
        <Trans id="4naYOx" /* Multi-model response */ />{" "}
        <ChevronDownIcon className="w-3 h-3" />
      </InlineRow>
      <InlineRow gap="3">
        {items.map((item, index) => (
          <Text
            flex
            className="flex-col"
            gap="2"
            position="relative"
            key={index}
          >
            <Text position="relative">
              <span
                className={joinClassNames(
                  "relative z-10 w-8 h-8 rounded-full overflow-hidden shrink-0 block transition-transform duration-300",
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
              </span>
              {count === index ? (
                <span className="animate-ping absolute inset-0 inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              ) : null}
            </Text>
          </Text>
        ))}
        <span className="block w-px h-full bg-slate-900/10" />
        <span className="w-8 h-8 flex items-center justify-center rounded-full ring-1 ring-slate-900/10">
          <ArrowRightFromFrameIcon className="w-4 h-4 shrink-0" />
        </span>
      </InlineRow>
      <Text
        padding="3"
        fullWidth
        flex
        className="items-start"
        gap="2"
        grow
        extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
      >
        <Text
          className="w-4 h-4"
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
        <Text fullWidth layout="start" flex gap="2" className="flex-col">
          <span
            className={`text-xs text-slate-600 font-medium tracking-tight transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            {items[count].model}
          </span>
          <span
            className={joinClassNames(
              items[count].bars[0],
              "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              isVisible ? "opacity-100" : "opacity-0",
            )}
          />
          <span
            className={joinClassNames(
              items[count].bars[1],
              "h-2 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500",
              isVisible ? "opacity-100" : "opacity-0",
            )}
          />
          <span
            className={joinClassNames(
              items[count].bars[2],
              "h-2 bg-slate-900/15 rounded-full animate-pulse transition-all duration-500",
              isVisible ? "opacity-100" : "opacity-0",
            )}
          />
        </Text>
      </Text>
    </Column>
  );
}
