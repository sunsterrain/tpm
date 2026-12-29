import { type ElementType, type ComponentProps, useState } from "react";

import { TeamPromotionIntroduction } from "./TeamPromotionIntroduction.tsx";
import { teamHighlights } from "./teamHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { useLingui, Trans } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.tsx";
import { TeamPromotionPanelView } from "./TeamPromotionPanelView.tsx";

import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.tsx";

export function TeamPromotionPanel({ inApp = false }: { inApp?: boolean }) {
  const [activeItem, setActiveItem] = useState(teamHighlights[0]);
  const { i18n, _: translate } = useLingui();
  const { localizeHref } = useSiteLocale();
  return (
    <section
      className={`space-y-10 relative sm:space-y-16 overflow-hidden antialiased ${inApp ? "py-20" : "py-28"} ${inApp ? "sm:min-h-screen" : ""}`}
      style={{
        backgroundImage: "url(/assets/marketing/blue-bg.webp)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col px-4 sm:px-6 items-center gap-5 mx-auto">
        <TeamIntroPill>
          <Trans id="✨ Introducing TypingMind for Teams" />
        </TeamIntroPill>
        <h2 className="max-w-4xl text-center text-4xl sm:text-6xl font-semibold">
          <Trans
            id="Build a unified <0>AI workspace</0> <1> for your team</1>"
            components={{
              0: <span className="inline-block" />,
              1: <span className="inline-block" />,
            }}
          />
        </h2>
        <TeamDescription className="mx-auto" inApp={inApp}>
          <Trans
            id="Centralized AI workspaces for any LLM. <0> Secure and private. Save your team hours per week.</0>"
            components={{
              0: <span className="inline-block" />,
            }}
          />
        </TeamDescription>
        <ThemedButton
          data-element-id="team-ad-learn-more-link"
          as="a"
          target="_blank"
          href={localizeHref("https://custom.typingmind.com/?ref=typingmind")}
        >
          <Trans id="Learn more" />
          <SmallArrowRight />
        </ThemedButton>
      </div>
      <div className="w-full overflow-hidden">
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
                  className={isActive ? "opacity-0" : "opacity-100"}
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
                  className={isActive ? "text-black" : "text-slate-500"}
                  inApp={inApp}
                >
                  {i18n._(item.label)}
                </TeamFeatureLabel>
                {isActive ? (
                  <TeamFeatureCenter>
                    <div className="flex items-center justify-center bg-blue-600 w-full h-full rounded-[18px]">
                      <item.icon className="h-[1.6rem] w-[1.6rem] shrink-0 text-white" />
                    </div>
                  </TeamFeatureCenter>
                ) : null}
              </TeamAdTabColumn>
            );
          })}
        </TeamAdTabList>
        <TeamPromotionIntroduction inApp={inApp} activeItem={activeItem} />
        <TeamPromotionPanelView />
      </div>
    </section>
  );
}

function TeamIntroPill(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center rounded-xl text-sm font-semibold px-3 py-1.5 w-fit text-white leading-none whitespace-nowrap bg-gradient-to-br from-blue-500 to-cyan-500"
      {...props}
    />
  );
}

function TeamDescription({
  inApp,
  className,
  ...props
}: Omit<ComponentProps<"p">, "inApp"> & { inApp: boolean }) {
  return (
    <p
      className={`text-slate-700 text-base text-center max-w-2xl ${inApp ? "dark:text-slate-200" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}

function TeamAdTabList({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex mb-8 sm:mb-12 overflow-x-auto gap-2 sm:gap-4 lg:gap-6 px-4 w-full max-w-full xl:justify-center"
      {...props}
    />
  );
}

function TeamAdTabColumn({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex flex-col relative items-center px-2 py-3 transition gap-[1.125rem] cursor-pointer min-w-[6rem] shrink-0"
      {...props}
    />
  );
}

function TeamFeatureIconFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`h-12 w-12 flex items-center justify-center border transition-opacity border-white bg-white/40 rounded-[14px] backdrop-blur-xl ${className ?? ""}`}
      {...props}
    />
  );
}

function TeamFeatureLabel({
  inApp,
  className,
  ...props
}: Omit<ComponentProps<"span">, "inApp"> & { inApp: boolean }) {
  return (
    <span
      className={`text-xs font-semibold whitespace-nowrap transition-colors ${inApp ? "dark:text-slate-100" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}

function TeamFeatureCenter(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center absolute overflow-hidden z-10 shadow-sm top-[0.4rem] w-[3.5rem] h-[3.5rem] rounded-[18px] p-[1px] bg-gradient-to-b from-white to-blue-600"
      {...props}
    />
  );
}
