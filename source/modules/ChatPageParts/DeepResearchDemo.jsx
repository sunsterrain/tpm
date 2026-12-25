import { useEffect, useState } from "react";
import "../ChatPage.jsx";

import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";

import { RoundAvatar } from "../components/common/RoundAvatar.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { PulsingHint } from "../components/common/PulsingHint.jsx";
import { DemoIconTile } from "../components/text/DemoIconTile.jsx";
import { DemoPanelColumn } from "../components/layout/DemoPanelColumn.jsx";
import { DemoPromptBubble } from "../components/text/DemoPromptBubble.jsx";
import { FullSizeSprite } from "../components/icons/FullSizeSprite.jsx";
import { DeepResearch0ResearchPlanText } from "./DeepResearchDemoElements.jsx";
export const DeepResearchDemo = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const [activeSection, setActiveSection] = useState(0);
  useEffect(() => {
    const intervalID = setInterval(() => {
      setActiveSection((previousCount) => {
        const amount = previousCount + 1;
        if (amount <= 8) {
          setVisibleSections(
            (previousState) => new Set([...previousState, amount]),
          );
          return amount;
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
  const handleJoinClassNames = (section, className) =>
    joinClassNames(
      className,
      visibleSections.has(section)
        ? "visible max-h-20 translate-y-0 transition-all duration-500"
        : "invisible max-h-0 translate-y-2 overflow-hidden",
    );
  return (
    <DemoPanelColumn cursor="default">
      <span
        className={handleJoinClassNames(
          1,
          "flex items-center gap-2 text-sm text-slate-600",
        )}
      >
        <RoundAvatar>
          <FullSizeSprite src="/assets/ai-characters/casey.webp" />
        </RoundAvatar>
        <DemoPromptBubble layout="start">
          <Trans id="nAjhKM" /* research the EV market from 2010 until now */ />
        </DemoPromptBubble>
      </span>
      <span className={handleJoinClassNames(2, "flex items-center gap-1")}>
        <Text box="6" block>
          <img
            loading="lazy"
            decoding="async"
            src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
          />
        </Text>
        <Text scale="xs" weight="medium" tone="captionSlate">
          <Trans id="KwCGoz" /* Deep Research › */ />
        </Text>
      </span>
      <DeepResearch0ResearchPlanText>
        <span className={handleJoinClassNames(3, "flex items-center gap-2")}>
          <Text box="6" block>
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </Text>
          <InlineRow gap="1">
            <DemoIconTile>
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </DemoIconTile>
            <Text weight="medium">
              <Trans
                id="K3cvT9"
                /* Deep Research <0>Research Plan...</0> */ components={{
                  0: <PulsingHint />,
                }}
              />
            </Text>
          </InlineRow>
        </span>
        <span className={handleJoinClassNames(4, "ms-8")}>
          <Trans
            id="lPYh4j" /* Here is the planned approach for this research task: */
          />
        </span>
        <span className={handleJoinClassNames(5, "ms-8")}>...</span>
        <span
          className={handleJoinClassNames(6, "ms-8 flex items-center gap-1")}
        >
          <DemoIconTile>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </DemoIconTile>
          <Text weight="medium">
            <Trans
              id="gCotps"
              /* Deep Research <0>Search Web...</0> */ components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
        <span
          className={handleJoinClassNames(7, "ms-8 flex items-center gap-1")}
        >
          <DemoIconTile>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </DemoIconTile>
          <Text weight="medium">
            <Trans
              id="6oy2tQ"
              /* Deep Research <0>Extract Web Page...</0> */ components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
        <span
          className={handleJoinClassNames(8, "ms-8 flex items-center gap-1")}
        >
          <DemoIconTile>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </DemoIconTile>
          <Text weight="medium">
            <Trans
              id="K3cvT9"
              /* Deep Research <0>Research Plan...</0> */ components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
      </DeepResearch0ResearchPlanText>
    </DemoPanelColumn>
  );
};
