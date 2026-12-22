import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConnectedSquaresIcon } from "../icons/ConnectedSquaresIcon.jsx";
import { SunIcon } from "../icons/SunIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { UserGroupSettingsIcon } from "../icons/UserGroupSettingsIcon.jsx";
import { SidebarLayoutIcon } from "../icons/SidebarLayoutIcon.jsx";
import { PieChartIcon } from "../icons/PieChartIcon.jsx";
import { DatabaseIcon } from "../icons/DatabaseIcon.jsx";
import { UserGroupIcon } from "../icons/UserGroupIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
let trustedBrandLogos = [
  {
    name: "Devon Energy",
    src: "/assets/landing-page/trusted-brands/devon.png",
  },
  {
    name: "Cardone Ventures",
    src: "/assets/landing-page/trusted-brands/cardone.png",
  },
  {
    name: "StoryTel",
    src: "/assets/landing-page/trusted-brands/storytel.png",
  },
  {
    name: "InnoGames",
    src: "/assets/landing-page/trusted-brands/innogames.png",
  },
  {
    name: "MentionMe",
    src: "/assets/landing-page/trusted-brands/mentionme.png",
  },
  {
    name: "Atomic Object",
    src: "/assets/landing-page/trusted-brands/atomicobject.png",
  },
  {
    name: "Kensington",
    src: "/assets/landing-page/trusted-brands/kensington.png",
  },
  {
    name: "Bright Data",
    src: "/assets/landing-page/trusted-brands/brightdata.png",
  },
  {
    name: "Triodos",
    src: "/assets/landing-page/trusted-brands/triodos.png",
  },
  {
    name: "Orca",
    src: "/assets/landing-page/trusted-brands/orca.png",
  },
  {
    name: "i22",
    src: "/assets/landing-page/trusted-brands/i22.png",
  },
  {
    name: "The Webb Schools",
    src: "/assets/landing-page/trusted-brands/webb.png",
  },
  {
    name: "Astana",
    src: "/assets/landing-page/trusted-brands/astana.png",
  },
  {
    name: "EU",
    src: "/assets/landing-page/trusted-brands/eu.png",
  },
  {
    name: "Milpond",
    src: "/assets/landing-page/trusted-brands/milpond.png",
  },
  {
    name: "ITHQ",
    src: "/assets/landing-page/trusted-brands/ithq.png",
  },
  {
    name: "Traffic Builders",
    src: "/assets/landing-page/trusted-brands/trafficbuilders.png",
  },
];
import { TeamPromotionPanelView } from "./TeamPromotionPanelParts/TeamPromotionPanelView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
let items = [
  {
    icon: UserGroupIcon,
    name: "Admin panel",
    label: {
      id: "SsHJsm",
    },
    image: "admin-panel.webp",
  },
  {
    icon: DatabaseIcon,
    name: "Knowledge base",
    label: {
      id: "x6IJvs",
    },
    image: "knowledge-base.webp",
  },
  {
    icon: PieChartIcon,
    name: "Analytics & reports",
    label: {
      id: "QgcyGp",
    },
    image: "analytics-reports.webp",
  },
  {
    icon: SidebarLayoutIcon,
    name: "Custom branding",
    label: {
      id: "A42Dqn",
    },
    image: "custom-branding.webp",
  },
  {
    icon: UserGroupSettingsIcon,
    name: "Roles & permissions",
    label: {
      id: "RzxgOE",
    },
    image: "roles-permissions.webp",
  },
  {
    icon: ShieldIcon,
    name: "Advanced auth",
    label: {
      id: "6Be51n",
    },
    image: "advanced-auth.webp",
  },
  {
    icon: SunIcon,
    name: "Usage limits",
    label: {
      id: "uFPO5Q",
    },
    image: "usage-limits.webp",
  },
  {
    icon: ConnectedSquaresIcon,
    name: "Integrations",
    label: {
      id: "nbfdhU",
    },
    image: "integrations.webp",
  },
];
function TeamPromotionPanel({ inApp = false }) {
  let [state, setState] = React.useState(items[0]),
    { i18n, _: _ } = useLingui(),
    { localizeHref } = SiteLocaleHook();
  return (
    <Stack
      as="section"
      style={{
        backgroundImage: "url(/assets/marketing/blue-bg.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      space="10"
      position="relative"
      spaceSm="16"
      overflow="hidden"
      antialiased
      className={joinClassNames(inApp ? "sm:min-h-screen py-20" : "py-28")}
    >
      <Stack px="4" pxSm="6" layout="column" align="center" gap="5" mx="auto">
        <div className="text-white leading-none w-fit flex items-center rounded-xl font-semibold bg-gradient-to-br from-blue-500 to-cyan-500 whitespace-nowrap text-sm px-3 py-1.5">
          <Trans id="CUhBpp" />
        </div>
        <h2 className="max-w-4xl text-center text-4xl sm:text-6xl font-semibold">
          <Trans
            id="UOJwwX"
            components={{
              0: <Text inlineBlock />,
              1: <Text inlineBlock />,
            }}
          />
        </h2>
        <p
          className={joinClassNames(
            inApp ? "dark:text-slate-200" : "",
            "text-center text-slate-700 text-base max-w-2xl mx-auto",
          )}
        >
          <Trans
            id="dgEL9C"
            components={{
              0: <Text inlineBlock />,
            }}
          />
        </p>
        <ThemedButton
          data-element-id="team-ad-learn-more-link"
          as="a"
          target="_blank"
          href={localizeHref("https://custom.typingmind.com/?ref=typingmind")}
        >
          <Trans id="zwWKhA" />
          <ArrowRightIcon className="h-4 w-4 shrink-0" />
        </ThemedButton>
      </Stack>
      <Stack fullWidth overflow="hidden">
        <Stack
          as="ul"
          data-element-id="team-ad-tab-list"
          style={{
            msOverflowStyle: "none",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
          role="tablist"
          mb="8"
          mbSm="12"
          layout="row"
          overflow="xAuto"
          gap="2"
          gapSm="4"
          gapLg="6"
          px="4"
          fullWidth
          className="max-w-full xl:justify-center"
        >
          {items.map((item) => {
            let matches = state.name === item.name;
            return (
              <Stack
                as="li"
                data-element-id="team-ad-tab"
                data-element-key={item.image}
                position="relative"
                layout="column"
                align="center"
                px="2"
                py="3"
                className="gap-[1.125rem] transition"
                cursor="pointer"
                extraClassName="min-w-[6rem]"
                noShrink
                onClick={() => setState(item)}
                key={item.name}
              >
                <div
                  className={joinClassNames(
                    matches ? "opacity-0" : "opacity-100",
                    "flex items-center justify-center border border-white bg-white/40 w-12 h-12 rounded-[14px] backdrop-blur-xl transition-opacity",
                  )}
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
                </div>
                <Text
                  scale="xs"
                  weight="semibold"
                  nowrap
                  className={joinClassNames(
                    "transition-colors",
                    inApp ? "dark:text-slate-100" : "",
                    matches ? "text-black" : "text-slate-500",
                  )}
                >
                  {i18n._(item.label)}
                </Text>
                {matches ? (
                  <div className="absolute top-[0.4rem] overflow-hidden flex justify-center items-center w-[3.5rem] h-[3.5rem] rounded-[18px] p-[1px] bg-gradient-to-b from-white to-blue-600 shadow-sm z-10">
                    <Stack
                      className="bg-blue-600"
                      fullWidth
                      fullHeight
                      extraClassName="rounded-[18px]"
                      layout="row"
                      align="center"
                      justify="center"
                    >
                      <item.icon className="h-[1.6rem] w-[1.6rem] shrink-0 text-white" />
                    </Stack>
                  </div>
                ) : null}
              </Stack>
            );
          })}
        </Stack>
        <Stack fullWidth px="4" pxSm="6" position="relative">
          <Stack
            position="relative"
            mx="auto"
            className={joinClassNames(inApp ? "sm:w-3/4" : "max-w-[58rem]")}
          >
            <div className="p-1.5 md:p-2.5 rounded-xl md:rounded-3xl  bg-white/30 backdrop-blur border border-white shadow-xl">
              <div className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 bg-gray-50/80 backdrop-blur-xl rounded-t-2xl border-b border-gray-100">
                <Stack layout="row" align="center" gap="1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                </Stack>
                <Stack
                  layout="row"
                  align="center"
                  gap="1"
                  className="ms-0.5 text-gray-400/70"
                >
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
                </Stack>
                <Stack
                  layout="row"
                  align="center"
                  gap="2.5"
                  className="ms-0.5 text-gray-300/70"
                >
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
                </Stack>
                <Stack grow layout="row" justify="center">
                  <Stack
                    layout="row"
                    align="center"
                    justify="center"
                    gap="1.5"
                    rounded="md"
                    textSize="xs"
                    px="3"
                    py="0.5"
                    bordered
                    className="bg-white/70 backdrop-blur text-gray-500 min-w-[220px] border-gray-200/60"
                  >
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
                  </Stack>
                </Stack>
              </div>
              <div
                className="relative w-full rounded-b-lg overflow-hidden md:rounded-b-2xl md:rounded-t-none rounded-lg md:rounded-2xl"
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
                      id: "DKZO1B",
                    })}
                    src={`/assets/landing-page/${item.image}`}
                    className={joinClassNames(
                      item.name === state.name ? "opacity-100" : "opacity-0",
                      "transition-opacity duration-300 absolute inset-0 w-full h-full object-cover",
                    )}
                    key={item.name}
                  />
                ))}
              </div>
            </div>
          </Stack>
        </Stack>
        <TeamPromotionPanelView />
      </Stack>
    </Stack>
  );
}
export { trustedBrandLogos };
export { TeamPromotionPanel };
