import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import { FillSecondaryfillView3 } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
export function ModelComparisonDemo() {
  let items = [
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
    ],
    [count, setCount] = React.useState(0),
    [flag, setFlag] = React.useState(true);
  React.useEffect(() => {
    let setIntervalResult = setInterval(() => {
      setFlag(false);
      setTimeout(() => {
        setCount((previousCount) => (previousCount + 1) % items.length);
        setFlag(true);
      }, 150);
    }, 1e3);
    return () => clearInterval(setIntervalResult);
  }, [items.length]);
  return (
    <div className="cursor-default p-6 text-sm flex flex-col gap-4 h-full">
      <Text
        as="span"
        scale="sm"
        layout="row"
        gap="2"
        className="text-slate-600"
      >
        <span className="block w-7 h-7 rounded-full overflow-hidden">
          <SpriteImage
            src="/assets/ai-characters/realistic-portraits.png"
            className="block w-full h-full"
          />
        </span>
        <span className="flex leading-none font-medium px-2.5 py-1.5 whitespace-nowrap bg-blue-600 text-white rounded-full text-xs">
          <Trans id="38qqRe" />
        </span>
      </Text>
      <Text
        as="span"
        scale="xs"
        layout="row"
        gap="2"
        className="text-slate-600"
      >
        <Trans id="4naYOx" /> <ChevronDownIcon className="w-3 h-3" />
      </Text>
      <Text as="span" layout="row" className="gap-3">
        {items.map((item, index) => (
          <span className="flex flex-col gap-2 relative" key={index}>
            <span className="relative">
              <span
                className={joinClassNames(
                  "relative z-10 w-8 h-8 rounded-full overflow-hidden shrink-0 block transition-transform duration-300",
                  count === index
                    ? "ring-1 ring-green-500 ring-offset-2 scale-125"
                    : "scale-100",
                )}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={item.logo}
                  alt={item.model}
                  className="w-full h-full object-cover"
                />
              </span>
              {count === index ? (
                <span className="animate-ping absolute inset-0 inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              ) : null}
            </span>
          </span>
        ))}
        <span className="block w-px h-full bg-slate-900/10" />
        <span className="w-8 h-8 flex items-center justify-center rounded-full ring-1 ring-slate-900/10">
          <FillSecondaryfillView3 className="w-4 h-4 shrink-0" />
        </span>
      </Text>
      <span className="p-3 w-full flex items-start gap-2 flex-1 flex-grow h-full bg-slate-900/5 rounded-xl">
        <Text
          as="span"
          noShrink
          block
          rounded="full"
          className="w-4 h-4 overflow-hidden"
        >
          <img
            loading="lazy"
            decoding="async"
            src={items[count].logo}
            alt={items[count].model}
            className={`transition-opacity duration-300 ${flag ? "opacity-100" : "opacity-0"}`}
          />
        </Text>
        <span className="w-full text-start flex gap-2 flex-col">
          <span
            className={`text-xs text-slate-600 font-medium tracking-tight transition-opacity duration-300 ${flag ? "opacity-100" : "opacity-0"}`}
          >
            {items[count].model}
          </span>
          <span
            className={joinClassNames(
              items[count].bars[0],
              "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              flag ? "opacity-100" : "opacity-0",
            )}
          />
          <span
            className={joinClassNames(
              items[count].bars[1],
              "h-2 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500",
              flag ? "opacity-100" : "opacity-0",
            )}
          />
          <span
            className={joinClassNames(
              items[count].bars[2],
              "h-2 bg-slate-900/15 rounded-full animate-pulse transition-all duration-500",
              flag ? "opacity-100" : "opacity-0",
            )}
          />
        </span>
      </span>
    </div>
  );
}
