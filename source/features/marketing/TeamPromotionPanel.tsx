import { TeamPromotionIntroduction } from "./TeamPromotionIntroduction.tsx";
import { teamHighlights } from "./teamHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { TeamPromotionPanelView } from "./TeamPromotionPanelView.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";
import {
  TeamIntroductionColumn,
  TeamAdTabColumn,
  TeamAdTabList,
  TeamDescription,
  TeamFeatureAccentTile,
  TeamFeatureCenter,
  TeamFeatureIconFrame,
  TeamFeatureLabel,
  TeamIntroPill,
  TeamPromotionContent,
  UnifiedWorkspaceTitle,
} from "./TeamPromotionPanelElements.tsx";

export function TeamPromotionPanel({ inApp = false }: { inApp?: boolean }) {
  const [activeItem, setActiveItem] = useState(teamHighlights[0]);
  const { i18n, _ } = useLingui();
  const { localizeHref } = useSiteLocale();
  return (
    <TeamPromotionContent
      as="section"
      style={{
        backgroundImage: "url(/assets/marketing/blue-bg.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      py={inApp ? "20" : "28"}
      minHeightSm={inApp ? "screen" : undefined}
    >
      <TeamIntroductionColumn>
        <TeamIntroPill>
          <Trans id="CUhBpp" /* ✨ Introducing TypingMind for Teams */ />
        </TeamIntroPill>
        <UnifiedWorkspaceTitle>
          <Trans
            id="UOJwwX"
            /* Build a unified <0>AI workspace</0> <1> for your team</1> */ components={{
              0: <Text inlineBlock />,
              1: <Text inlineBlock />,
            }}
          />
        </UnifiedWorkspaceTitle>
        <TeamDescription mx="auto" inApp={inApp}>
          <Trans
            id="dgEL9C"
            /* Centralized AI workspaces for any LLM. <0> Secure and private. Save your team hours per we... */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </TeamDescription>
        <ThemedButton
          data-element-id="team-ad-learn-more-link"
          as="a"
          target="_blank"
          href={localizeHref("https://custom.typingmind.com/?ref=typingmind")}
        >
          <Trans id="zwWKhA" /* Learn more */ />
          <SmallArrowRight />
        </ThemedButton>
      </TeamIntroductionColumn>
      <Stack fullWidth overflow="hidden">
        <TeamAdTabList
          as="ul"
          data-element-id="team-ad-tab-list"
          style={{
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
          role="tablist"
        >
          {teamHighlights.map((item) => {
            const isActive = activeItem.name === item.name;
            return (
              <TeamAdTabColumn
                as="li"
                data-element-id="team-ad-tab"
                data-element-key={item.image}
                onClick={() => setActiveItem(item)}
                key={item.name}
              >
                <TeamFeatureIconFrame
                  opacity={isActive ? "none" : "full"}
                  style={{
                    boxShadow: "rgba(2, 2, 16, 0.06) 0px 3px 4px 0px",
                  }}
                >
                  <item.icon
                    className={joinClassNames(
                      inApp ? "dark:text-slate-100" : "",
                      "h-6 w-6 shrink-0 text-slate-600",
                    )}
                  />
                </TeamFeatureIconFrame>
                <TeamFeatureLabel tone={isActive ? "blackPlain" : "slateMuted"} inApp={inApp}>
                  {i18n._(item.label)}
                </TeamFeatureLabel>
                {isActive ? (
                  <TeamFeatureCenter>
                    <TeamFeatureAccentTile>
                      <item.icon className="h-[1.6rem] w-[1.6rem] shrink-0 text-white" />
                    </TeamFeatureAccentTile>
                  </TeamFeatureCenter>
                ) : null}
              </TeamAdTabColumn>
            );
          })}
        </TeamAdTabList>
        <TeamPromotionIntroduction inApp={inApp} activeItem={activeItem} />
        <TeamPromotionPanelView />
      </Stack>
    </TeamPromotionContent>
  );
}
