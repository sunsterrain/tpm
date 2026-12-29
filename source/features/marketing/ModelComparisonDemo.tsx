import { type ComponentProps, useEffect, useState } from "react";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ArrowRightFromFrameIcon } from "../../shared/icons/ArrowRightFromFrameIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";

import { RoundAvatar } from "./ui/RoundAvatar.tsx";
import { CoverImage } from "../../shared/ui/common/CoverImage.tsx";
import { DemoMessageBubble } from "./ui/DemoMessageBubble.tsx";
import { DemoPromptBubble } from "./ui/DemoPromptBubble.tsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.tsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";
import { PingRing } from "../../shared/ui/text/PingRing.tsx";

function ComparisonAvatar({
  selected,
  className,
  ...props
}: Omit<ComponentProps<"span">, "selected"> & { selected: boolean }) {
  return (
    <span
      className={`h-8 w-8 shrink-0 block rounded-full relative z-10 overflow-hidden ${selected ? "ring-1 ring-green-500 ring-offset-2 scale-125" : "scale-100"} ${className ?? ""}`}
      {...props}
    />
  );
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
    <div className="flex flex-col cursor-default p-6 text-sm gap-4 h-full">
      <span className="flex items-center gap-2 text-sm text-slate-600">
        <RoundAvatar>
          <FullSizeSprite src="/assets/ai-characters/realistic-portraits.png" />
        </RoundAvatar>
        <DemoPromptBubble className="whitespace-nowrap">
          <Trans id="build an MVP for this idea" />
        </DemoPromptBubble>
      </span>
      <span className="flex items-center gap-2 text-xs text-slate-600">
        <Trans id="Multi-model response" /> <ChevronDownIcon className="w-3 h-3" />
      </span>
      <span className="flex items-center gap-3">
        {items.map((item, index) => (
          <span className="flex flex-col gap-2 relative" key={index}>
            <span className="relative">
              <ComparisonAvatar
                className="transition-transform duration-300"
                selected={activeIndex === index}
              >
                <CoverImage loading="lazy" decoding="async" src={item.logo} alt={item.model} />
              </ComparisonAvatar>
              {activeIndex === index ? <PingRing className="inset-0 bg-green-400" /> : null}
            </span>
          </span>
        ))}
        <span className="block bg-slate-900/10 h-full w-px" />
        <span className="flex items-center h-8 w-8 rounded-full justify-center ring-1 ring-slate-900/10">
          <ArrowRightFromFrameIcon className="w-4 h-4 shrink-0" />
        </span>
      </span>
      <DemoMessageBubble>
        <span className="h-4 w-4 rounded-full overflow-hidden shrink-0 block">
          <img
            loading="lazy"
            decoding="async"
            src={items[activeIndex].logo}
            alt={items[activeIndex].model}
            className={`transition-opacity duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          />
        </span>
        <DemoTextColumn className="text-start">
          <span
            className={`text-slate-600 text-xs font-medium transition-opacity tracking-tight duration-300 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            {items[activeIndex].model}
          </span>
          <span
            className={`animate-pulse duration-500 transition-all rounded-full bg-slate-900/5 h-2 ${isVisible ? "opacity-100" : "opacity-0"} ${items[activeIndex].bars[0] ?? ""}`}
          />
          <span
            className={`animate-pulse duration-500 transition-all rounded-full bg-slate-900/10 h-2 ${isVisible ? "opacity-100" : "opacity-0"} ${items[activeIndex].bars[1] ?? ""}`}
          />
          <span
            className={`animate-pulse duration-500 transition-all rounded-full h-2 ${isVisible ? "opacity-100" : "opacity-0"} ${joinClassNames("bg-slate-900/15", items[activeIndex].bars[2]) ?? ""}`}
          />
        </DemoTextColumn>
      </DemoMessageBubble>
    </div>
  );
}
