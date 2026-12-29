import { useEffect, useState, type ReactNode } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { RoundAvatar } from "./ui/RoundAvatar.tsx";

import { PulsingHint } from "./ui/PulsingHint.tsx";
import { DemoIconTile } from "./ui/DemoIconTile.tsx";
import { DemoPanelColumn } from "../../shared/ui/layout/DemoPanelColumn.tsx";
import { DemoPromptBubble } from "./ui/DemoPromptBubble.tsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";

interface RevealStepProps {
  visible: boolean;
  className: string;
  children: ReactNode;
}

/** Step of the demo that slides in when it becomes `visible`. */
function RevealStep({ visible, className, children }: RevealStepProps) {
  return (
    <span
      className={joinClassNames(
        className,
        visible
          ? "visible max-h-20 translate-y-0 transition-all duration-500"
          : "invisible max-h-0 translate-y-2 overflow-hidden",
      )}
    >
      {children}
    </span>
  );
}

function DeepResearchToolCall({ visible, children }: { visible: boolean; children: ReactNode }) {
  return (
    <RevealStep visible={visible} className="ms-8 flex items-center gap-1">
      <DemoIconTile>
        <img
          loading="lazy"
          decoding="async"
          src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
        />
      </DemoIconTile>
      <span className="font-medium">{children}</span>
    </RevealStep>
  );
}

export const DeepResearchDemo = () => {
  const [visibleSections, setVisibleSections] = useState<Set<any> | Set<number>>(new Set());
  const [activeSection, setActiveSection] = useState(0);
  useEffect(() => {
    const intervalID = setInterval(() => {
      setActiveSection((previousCount) => {
        const nextCount = previousCount + 1;
        if (nextCount <= 8) {
          setVisibleSections((previousState) => new Set([...previousState, nextCount]));
          return nextCount;
        }
        setVisibleSections(new Set());
        setTimeout(() => {
          setActiveSection(1);
          setVisibleSections(new Set([1]));
        }, 5);
        return 8;
      });
    }, 800);
    return () => clearInterval(intervalID);
  }, []);
  const isVisible = (section: number) => visibleSections.has(section);
  return (
    <DemoPanelColumn className="cursor-default">
      <RevealStep visible={isVisible(1)} className="flex items-center gap-2 text-sm text-slate-600">
        <RoundAvatar>
          <FullSizeSprite src="/assets/ai-characters/casey.webp" />
        </RoundAvatar>
        <DemoPromptBubble className="text-start">
          <Trans id="research the EV market from 2010 until now" />
        </DemoPromptBubble>
      </RevealStep>
      <RevealStep visible={isVisible(2)} className="flex items-center gap-1">
        <span className="h-6 w-6 block">
          <img
            loading="lazy"
            decoding="async"
            src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
          />
        </span>
        <span className="text-xs font-medium text-slate-600">
          <Trans id="Deep Research ›" />
        </span>
      </RevealStep>
      <span className="text-start text-xs flex flex-col gap-2 text-slate-600">
        <RevealStep visible={isVisible(3)} className="flex items-center gap-2">
          <span className="h-6 w-6 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </span>
          <span className="flex items-center gap-1">
            <DemoIconTile>
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </DemoIconTile>
            <span className="font-medium">
              <Trans
                id="Deep Research <0>Research Plan...</0>"
                components={{
                  0: <PulsingHint />,
                }}
              />
            </span>
          </span>
        </RevealStep>
        <RevealStep visible={isVisible(4)} className="ms-8">
          <Trans id="Here is the planned approach for this research task:" />
        </RevealStep>
        <RevealStep visible={isVisible(5)} className="ms-8">
          ...
        </RevealStep>
        <DeepResearchToolCall visible={isVisible(6)}>
          <Trans
            id="Deep Research <0>Search Web...</0>"
            components={{
              0: <PulsingHint />,
            }}
          />
        </DeepResearchToolCall>
        <DeepResearchToolCall visible={isVisible(7)}>
          <Trans
            id="Deep Research <0>Extract Web Page...</0>"
            components={{
              0: <PulsingHint />,
            }}
          />
        </DeepResearchToolCall>
        <DeepResearchToolCall visible={isVisible(8)}>
          <Trans
            id="Deep Research <0>Research Plan...</0>"
            components={{
              0: <PulsingHint />,
            }}
          />
        </DeepResearchToolCall>
      </span>
    </DemoPanelColumn>
  );
};
