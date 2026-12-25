import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConnectedSquaresIcon } from "../../shared/icons/ConnectedSquaresIcon.jsx";
import { SunIcon } from "../../shared/icons/SunIcon.jsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.jsx";
import { UserGroupSettingsIcon } from "../../shared/icons/UserGroupSettingsIcon.jsx";
import { SidebarLayoutIcon } from "../../shared/icons/SidebarLayoutIcon.jsx";
import { PieChartIcon } from "../../shared/icons/PieChartIcon.jsx";
import { DatabaseIcon } from "../../shared/icons/DatabaseIcon.jsx";
import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { TeamPromotionPanelView } from "./TeamPromotionPanelView.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.jsx";
import {
  AiCompanyComRow,
  AiCompanyComSection,
  IntroducingTypingMindForTeamsColumn,
  TeamAdTabColumn,
  TeamAdTabList,
  TeamBrowserBar,
  TeamBrowserFrame,
  TeamDescription,
  TeamFeatureAccentTile,
  TeamFeatureCenter,
  TeamFeatureIconFrame,
  TeamFeatureLabel,
  TeamIntroPill,
  TeamPromotionContent,
  TeamScreenshots,
  UnifiedWorkspaceTitle,
} from "./TeamPromotionPanelElements.jsx";

const items = [
  {
    icon: UserGroupIcon,
    name: "Admin panel",
    label: {
      id: "SsHJsm" /* Admin panel */,
    },
    image: "admin-panel.webp",
  },
  {
    icon: DatabaseIcon,
    name: "Knowledge base",
    label: {
      id: "x6IJvs" /* Knowledge base */,
    },
    image: "knowledge-base.webp",
  },
  {
    icon: PieChartIcon,
    name: "Analytics & reports",
    label: {
      id: "QgcyGp" /* Analytics & reports */,
    },
    image: "analytics-reports.webp",
  },
  {
    icon: SidebarLayoutIcon,
    name: "Custom branding",
    label: {
      id: "A42Dqn" /* Custom branding */,
    },
    image: "custom-branding.webp",
  },
  {
    icon: UserGroupSettingsIcon,
    name: "Roles & permissions",
    label: {
      id: "RzxgOE" /* Roles & permissions */,
    },
    image: "roles-permissions.webp",
  },
  {
    icon: ShieldIcon,
    name: "Advanced auth",
    label: {
      id: "6Be51n" /* Advanced auth */,
    },
    image: "advanced-auth.webp",
  },
  {
    icon: SunIcon,
    name: "Usage limits",
    label: {
      id: "uFPO5Q" /* Usage limits */,
    },
    image: "usage-limits.webp",
  },
  {
    icon: ConnectedSquaresIcon,
    name: "Integrations",
    label: {
      id: "nbfdhU" /* Integrations */,
    },
    image: "integrations.webp",
  },
];

export function TeamPromotionPanel({ inApp = false }) {
  const [activeItem, setActiveItem] = useState(items[0]);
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
      className={joinClassNames(inApp ? "sm:min-h-screen py-20" : "py-28")}
    >
      <IntroducingTypingMindForTeamsColumn>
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
        <TeamDescription
          className={joinClassNames(
            "mx-auto",
            inApp ? "dark:text-slate-200" : "",
          )}
        >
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
      </IntroducingTypingMindForTeamsColumn>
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
          {items.map((item) => {
            const matches = activeItem.name === item.name;
            return (
              <TeamAdTabColumn
                as="li"
                data-element-id="team-ad-tab"
                data-element-key={item.image}
                onClick={() => setActiveItem(item)}
                key={item.name}
              >
                <TeamFeatureIconFrame
                  opacity={matches ? "none" : "full"}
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
                <TeamFeatureLabel
                  tone={matches ? "blackPlain" : "slateMuted"}
                  className={inApp ? "dark:text-slate-100" : ""}
                >
                  {i18n._(item.label)}
                </TeamFeatureLabel>
                {matches ? (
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
        <AiCompanyComSection>
          <Stack
            position="relative"
            mx="auto"
            className={joinClassNames(inApp ? "sm:w-3/4" : "max-w-[58rem]")}
          >
            <TeamBrowserFrame>
              <TeamBrowserBar>
                <Row gap="1.5">
                  <Text box="2.5" rounded="full" className="bg-[#ff5f57]" />
                  <Text box="2.5" rounded="full" className="bg-[#febc2e]" />
                  <Text box="2.5" rounded="full" className="bg-[#28c840]" />
                </Row>
                <Row gap="1" ms="0.5" className="text-gray-400/70">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Row>
                <Row gap="2.5" ms="0.5" className="text-gray-300/70">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Row>
                <Row grow justify="center" align="none">
                  <AiCompanyComRow>
                    <svg
                      className="w-2.5 h-2.5 text-gray-400/80 shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <rect x="5" y="11" width="14" height="10" rx="2" />
                      <path d="M8 11V7a4 4 0 118 0v4" />
                    </svg>
                    <span className="text-gray-600 font-normal">
                      ai.company.com
                    </span>
                  </AiCompanyComRow>
                </Row>
              </TeamBrowserBar>
              <TeamScreenshots
                style={{
                  aspectRatio: "3160 / 1496",
                }}
              >
                {items.map((item) => (
                  <img
                    loading="lazy"
                    decoding="async"
                    width="3160"
                    height="1496"
                    alt={_({
                      id: "DKZO1B" /* The comprehensive AI chat solution for teams */,
                    })}
                    src={`/assets/landing-page/${item.image}`}
                    className={joinClassNames(
                      item.name === activeItem.name
                        ? "opacity-100"
                        : "opacity-0",
                      "transition-opacity duration-300 absolute inset-0 w-full h-full object-cover",
                    )}
                    key={item.name}
                  />
                ))}
              </TeamScreenshots>
            </TeamBrowserFrame>
          </Stack>
        </AiCompanyComSection>
        <TeamPromotionPanelView />
      </Stack>
    </TeamPromotionContent>
  );
}
