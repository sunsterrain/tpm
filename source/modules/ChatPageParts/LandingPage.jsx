import { ShareIcon } from "../icons/ShareIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { renderLandingBuyLicenseButton } from "./LandingPageViews/LandingBuyLicenseButton.jsx";
import { renderLandingTrustpilotReviewLink } from "./LandingPageViews/LandingTrustpilotReviewLink.jsx";
import {
  featureGroups,
  GradientBackdrop,
  LandingSectionSpacer,
  FeatureGrid,
  ContentSectionClassNameTitleSectionClassNameView,
  landingCustomerLogos,
  WidthHeightView16,
  SparkleQuillIcon,
  DatabaseKeyIcon,
  DocumentBlockedIcon,
  PasswordFieldIcon,
} from "../ChatPage.jsx";
import { SmallCloseIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { WidgetsIcon } from "../icons/CloudOffAndGridIcons.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import {
  Transition,
  TransitionChild,
  Dialog,
  DialogPanel,
} from "@headlessui/react";
import {
  Root,
  Viewport,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
} from "@radix-ui/react-scroll-area";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LandingSaleBannerButtonView } from "./LandingSaleBannerButtonView.jsx";
import { IncludeDarkModeView } from "./IncludeDarkModeView.jsx";
import "./ReverseDurationView.jsx";
import { TextColorsView } from "./TextColorsView.jsx";
import "./ModelComparisonDemo.jsx";
import "./ConnectorSetupDemo.jsx";
import "./AlternatingArrows.jsx";
import "./DeepResearchDemo.jsx";
import { WebSearchDemo } from "./WebSearchDemo.jsx";
import { TestimonialsCarousel } from "./TestimonialsCarousel.jsx";
import { MarketingFooter } from "./MarketingFooter.jsx";
import { LandingTeamSolutionLink } from "../components/links/LandingTeamSolutionLink.jsx";
import { LandingTryFreeButton } from "../components/buttons/LandingTryFreeButton.jsx";
import { PillBadge } from "../components/surfaces/Cards.jsx";
import { GradientDot } from "../components/surfaces/Dots.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { LandingCloseButton } from "../components/buttons/LandingCloseButton.jsx";
export function LandingPage({
  open,
  setOpen,
  setOpenBuy,
  onTryNow,
  onClosed,
  withPopup = true,
  withHero = true,
  withBanner = false,
  showFloatingTeamAd = true,
  showTryFreeButton = true,
  showFooter = true,
  ctaText,
}) {
  let { _: _ } = useLingui(),
    { localizeHref } = SiteLocaleHook(),
    helper = () => {
      trackVercelEvent("landing-get-lifetime-license-clicked");
      setOpenBuy(true);
    };
  function _Viewf({ title: title2, items, className, showImageFirst = false }) {
    let [count, setCount] = React.useState(0);
    return (
      <div className="space-y-10 max-w-6xl mx-auto">
        <h2 className="mx-auto text-center text-5xl sm:text-6xl font-semibold">
          {title2}
        </h2>
        <div
          className={joinClassNames(
            className,
            "grid grid-cols-1 @[1000px]:grid-cols-2 gap-8 w-full",
          )}
        >
          <div
            className={joinClassNames(
              showImageFirst ? "sm:order-2" : "sm:order-1",
              "flex flex-col gap-y-2",
            )}
          >
            {items.map((item, index) => (
              <div className="relative group" key={index}>
                <details
                  open={count === index}
                  className={joinClassNames("group no-marker")}
                >
                  <summary
                    data-element-id="landing-feature-tab"
                    data-element-key={item.id}
                    onClick={(event) => {
                      event.preventDefault();
                      setCount(index);
                    }}
                    className={joinClassNames(
                      "text-xl w-full py-2 text-start transition-colors cursor-pointer list-none",
                      count === index
                        ? "font-semibold text-slate-900"
                        : "font-medium text-slate-600 border-b border-slate-200",
                    )}
                  >
                    {item.text}
                  </summary>
                  <div
                    className={joinClassNames(
                      count === index ? "border-b-2 border-slate-900" : "",
                      "text-start pb-2 text-slate-600 transition-all duration-300",
                      count === index
                        ? "opacity-100 max-h-40"
                        : "opacity-0 max-h-0 overflow-hidden",
                    )}
                  >
                    {item.description}
                  </div>
                  <div className="@[1000px]:hidden block relative w-full h-full max-w-xl mx-auto my-4 aspect-[1420/1080]">
                    <div
                      className={joinClassNames(
                        "bg-slate-200 rounded-2xl overflow-hidden aspect-[1420/1080] mx-auto absolute inset-0 transition-opacity duration-300",
                        count === index
                          ? "opacity-100"
                          : "opacity-0 pointer-events-none",
                      )}
                    >
                      <div className="relative w-full h-full p-2">
                        <div className="bg-white/20 inset-0 w-full h-full absolute -z-0 aspect-[1420/1080]" />
                        <div className="overflow-hidden shrink-0 z-10 relative aspect-[1420/1080] w-full p-2">
                          <img
                            loading="lazy"
                            decoding="async"
                            src={item.image}
                            alt={item.text}
                            className="w-full aspect-[1420/1080]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </details>
                {count !== index && (
                  <div className="absolute bottom-0 start-0 w-full h-[2px] overflow-hidden">
                    <div className="w-full h-full bg-slate-900 -translate-x-full group-hover:translate-x-0 rtl:translate-x-full transition-transform duration-300 ease-out" />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div
            className={joinClassNames(
              showImageFirst ? "sm:order-1" : "sm:order-2",
              "@[1000px]:block hidden relative w-full h-full min-h-[300px] aspect-[1420/1080]",
            )}
          >
            {items.map((item, index) => (
              <div
                className={joinClassNames(
                  "bg-slate-200 rounded-2xl overflow-hidden aspect-[1420/1080] mx-auto absolute inset-0 transition-opacity duration-300",
                  count === index
                    ? "opacity-100"
                    : "opacity-0 pointer-events-none",
                )}
                key={index}
              >
                <div className="relative w-full h-full p-2">
                  <div className="bg-white/20 inset-0 w-full h-full absolute -z-0 aspect-[1420/1080]" />
                  <div className="z-10 relative aspect-[1420/1080] w-full p-2">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={item.text}
                      className="w-full aspect-[1420/1080]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center mx-auto w-full">
          <ThemedButton
            data-element-id="landing-buy-license-button"
            data-element-key="feature-showcase"
            onClick={helper}
            className="group w-fit"
          >
            {ctaText ||
              _({
                id: "6arQoE",
              })}
            <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
          </ThemedButton>
        </div>
      </div>
    );
  }
  function _Viewb() {
    let { i18n, _: _10 } = useLingui();
    return (
      <section className="relative bg-neutral-900 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10 sm:space-y-16 text-white overflow-hidden">
        <h2 className="text-center text-4xl sm:text-5xl font-semibold">
          <Trans id="hN9FU1" />
        </h2>
        <div
          style={{
            scrollbarWidth: "thin",
            msOverflowStyle: "thin",
            scrollbarColor: "#4b5563 #1a1c1f",
          }}
          className="max-w-6xl mx-auto overflow-x-auto"
        >
          <ul className="mx-auto w-[1600px] @[970px]:max-w-[950px] columns-6 @[970px]:columns-3 cursor-default">
            {featureGroups.map((featureGroup, index) => (
              <li
                className={joinClassNames(
                  featureGroup?.type === "group"
                    ? "text-base font-semibold"
                    : "text-sm",
                  featureGroup?.type === "group"
                    ? 0 === index
                      ? ""
                      : "mt-5"
                    : "",
                  "text-slate-100 transition-all  flex items-start mb-1",
                )}
                key={index}
              >
                {i18n._(featureGroup.name)}
              </li>
            ))}
          </ul>
        </div>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="all-features"
          onClick={helper}
          className="group w-fit"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </section>
    );
  }
  let callback = () => (
    <ReactJsxRuntime.Fragment>
      {withBanner ? <LandingSaleBannerButtonView onClick={helper} /> : null}
      {withHero ? (
        <ReactJsxRuntime.Fragment>
          <div
            className={joinClassNames(
              "absolute h-[600px] w-full top-0 -z-10 opacity-60 bg-gradient-to-b from-blue-100 via-cyan-50 to-white",
              withPopup ? "rounded-t-2xl sm:rounded-t-[45px] " : "",
            )}
          />
          <div className="px-4 z-[60] mt-12 sm:mt-24">
            <div className="justify-start items-center gap-x-2 md:gap-x-2 inline-flex">
              <img
                decoding="async"
                src="/logo.png"
                alt="TypingMind"
                className="flex-col rounded-lg md:rounded-lg w-8 h-8 md:w-8 md:h-8 justify-start items-start inline-flex object-cover"
              />
              <div className="text-base md:text-xl">
                <span className="text-slate-900 font-bold font-inter leading-10">
                  Typing
                </span>
                <span className="text-blue-600 font-bold font-inter leading-10">
                  Mind
                </span>
              </div>
              {showFloatingTeamAd ? (
                <ReactJsxRuntime.Fragment>
                  <div className="h-6 w-[2px] bg-gray-300" />
                  <LandingTeamSolutionLink
                    target="_blank"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "VSZEwA",
                    })}
                    href={localizeHref(
                      "https://custom.typingmind.com/?ref=typingmind",
                    )}
                  >
                    <Trans id="2OR4ny" />
                  </LandingTeamSolutionLink>
                </ReactJsxRuntime.Fragment>
              ) : null}
            </div>
          </div>
          <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
            <div className="px-4 sm:px-6 lg:px-8 pt-4 mx-auto flex flex-col gap-y-6 sm:gap-y-10">
              <div className="space-y-3 mx-auto sm:max-w-none">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                  <Trans
                    id="JkIU05"
                    components={{
                      0: (
                        <span
                          style={{
                            color: "#3b82f6",
                            backgroundImage:
                              "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                            WebkitTextFillColor: "transparent",
                          }}
                          className="bg-clip-text text-transparent inline-block"
                        />
                      ),
                    }}
                  />
                </h1>
                <p className="text-slate-800 text-lg sm:text-xl md:whitespace-nowrap">
                  <Trans id="ppDL3t" />
                </p>
              </div>
              <div className="mx-auto max-w-sm gap-2 grid grid-cols-1 items-center justify-center">
                <ThemedButton
                  data-element-id="landing-buy-license-button"
                  data-element-key="hero"
                  onClick={helper}
                  className="group !h-12 !px-5 sm:!px-6"
                >
                  {ctaText ||
                    _({
                      id: "Wc4YZZ",
                    })}
                  <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
                </ThemedButton>
                {showTryFreeButton ? (
                  <LandingTryFreeButton
                    style={{
                      color: "#000",
                    }}
                    onClick={() => {
                      trackVercelEvent("landing-try-for-free-clicked");
                      onTryNow();
                    }}
                    theme="transparent"
                  >
                    <Trans id="XjMylT" />
                  </LandingTryFreeButton>
                ) : null}
              </div>
              <div className="flex items-center justify-center mx-auto gap-2 flex-col sm:flex-row">
                <div className="w-[200px] aspect-[628/143]">
                  <img
                    decoding="async"
                    src="/assets/landing-page/user-avatars.webp"
                    className="w-[200px] aspect-[628/143]"
                    alt={_({
                      id: "rQ9ctm",
                    })}
                  />
                </div>
                <p className="text-sm text-slate-600 text-start">
                  <Trans
                    id="POlfVr"
                    components={{
                      0: <b className="text-slate-900" />,
                    }}
                  />
                </p>
              </div>
              <IncludeDarkModeView />
              <GradientBackdrop />
            </div>
          </div>
          <LandingSectionSpacer />
        </ReactJsxRuntime.Fragment>
      ) : null}
      {renderLandingBuyLicenseButton({
        p: helper,
        ctaText,
        m: _,
      })}
      <LandingSectionSpacer />
      <section className="bg-neutral-900 px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-16 text-white">
        <div className="space-y-3 mx-auto max-w-2xl flex flex-col gap-1">
          <h3 className="text-2xl sm:text-3xl font-semibold text-center">
            <Trans id="EWYcuO" />
          </h3>
          <p className="text-sm text-slate-100">
            <Trans id="qjExl5" />
          </p>
        </div>
        <div className="grid grid-cols-2 @[540px]:grid-cols-5 items-center justify-center mx-auto">
          {landingCustomerLogos.map((landingCustomerLogo, index) => (
            <div
              className="flex items-center justify-center -m-2 md:-m-4"
              key={index}
            >
              <div className="w-24 sm:w-28 grayscale aspect-square">
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </div>
            </div>
          ))}
        </div>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="trusted-organizations"
          onClick={helper}
          className="group"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </section>
      <div className="py-32 bg-slate-50 px-4 sm:px-6 lg:px-8 mx-auto space-y-10 sm:space-y-16">
        <div className="gap-4 flex flex-col items-center justify-center">
          <PillBadge>
            <GradientDot />
            <Trans id="I-dkiT" />
          </PillBadge>
          <h2 className="text-4xl sm:text-6xl font-semibold">
            <Trans
              id="z2hWhS"
              components={{
                0: (
                  <span
                    style={{
                      color: "#3b82f6",
                      backgroundImage:
                        "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                      WebkitTextFillColor: "transparent",
                    }}
                    className="bg-clip-text text-transparent"
                  />
                ),
              }}
            />
          </h2>
          <p className="text-slate-700 text-base">
            <Trans id="CtE3I_" />
          </p>
        </div>
        <FeatureGrid className="@[1000px]:auto-rows-[7.2rem] !gap-6">
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "4_xiC_",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jAc9Ep",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-4"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="h-full aspect-square">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/use-llms-with-artifacts.webp"
                alt={_({
                  id: "j6cF6m",
                })}
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "xS1NB0",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "UBfqYL",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-4 @[1000px]:row-end-7"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "zw0oWl",
                })}
                src="/assets/landing-page/project-settings-claude-anthropic.webp"
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "AD2cb3",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "XVe84B",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/using-web-search.webp"
                alt={_({
                  id: "2cucmB",
                })}
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "S2nhz7",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Mieyaz",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-3 @[1000px]:row-end-5"
            contentSectionClassName="relative p-4 flex items-center justify-center overflow-hidden h-fit"
          >
            <div className="w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "_c9X-N",
                })}
                src="/assets/landing-page/voice-input-and-text-to-speech.webp"
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "y-PYsn",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "1B_wJd",
            })}
            className="group @[600px]:col-span-2 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-1 @[1000px]:row-end-4"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/interactive-canvas-editor-chatgpt.webp"
              />
            </div>
            <TextColorsView
              text={_({
                id: "Zty_IJ",
              })}
              className="text-transparent absolute inset-0 self-center"
            />
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-48 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "bXZ7F0",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jJmaRb",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-4 @[1000px]:row-end-7"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "R56-t9",
                })}
                src="/assets/landing-page/chat-with-documents.webp"
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
          <ContentSectionClassNameTitleSectionClassNameView
            title={_({
              id: "vHBIc1",
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Plp849",
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-5 @[1000px]:row-end-7"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <div className="max-w-[450px] w-full mx-auto aspect-square shrink-0">
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "ar-Mg5",
                })}
                src="/assets/landing-page/easily-manage-chats.webp"
              />
            </div>
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-36 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </ContentSectionClassNameTitleSectionClassNameView>
        </FeatureGrid>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="chat-management"
          onClick={helper}
          className="group w-fit"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </div>
      <LandingSectionSpacer />
      {renderLandingTrustpilotReviewLink({
        m: _,
        p: helper,
        ctaText,
      })}
      <LandingSectionSpacer />
      <div className="px-4 sm:px-6 lg:px-8 mx-auto space-y-8">
        <div className="mx-auto w-fit flex items-center justify-center gap-2 px-3 py-1 rounded-full ring-1 ring-slate-300 text-sm font-medium">
          <GradientDot />
          <Trans id="qbgW-C" />
        </div>
        <_Viewf
          title={
            <ReactJsxRuntime.Fragment>
              <Trans
                id="2GPk5C"
                components={{
                  0: <span className="inline-block" />,
                }}
              />
            </ReactJsxRuntime.Fragment>
          }
          items={[
            {
              text: _({
                id: "P3gmzM",
              }),
              description: _({
                id: "dOgvOP",
              }),
              image: "/assets/landing-page/upload-documents-for-ai-agents.webp",
            },
            {
              text: _({
                id: "2j50A2",
              }),
              description: _({
                id: "h9jyeu",
              }),
              image:
                "/assets/landing-page/fetch-real-time-data-with-dynamic-context-via-api-for-ai-agents.webp",
            },
            {
              text: _({
                id: "xbmN3R",
              }),
              description: _({
                id: "l2gLAg",
              }),
              image: "/assets/landing-page/connect-plugins-for-ai-agents.webp",
            },
            {
              text: _({
                id: "1gfkzT",
              }),
              description: _({
                id: "MECeFr",
              }),
              image: "/assets/landing-page/assign-any-llms-for-ai-agents.webp",
            },
            {
              text: _({
                id: "W8qt-x",
              }),
              description: _({
                id: "RErmq8",
              }),
              image: "/assets/landing-page/ai-agents-promt-chaining.webp",
            },
            {
              text: _({
                id: "c3nIan",
              }),
              description: _({
                id: "7yyLtw",
              }),
              image:
                "/assets/landing-page/add-text-to-speech-to-ai-agents.webp",
            },
            {
              text: _({
                id: "iQILYA",
              }),
              description: _({
                id: "-WzXb6",
              }),
              image: "/assets/landing-page/over-50-pre-built-agents.webp",
            },
          ]}
        />
      </div>
      <LandingSectionSpacer />
      <div className="space-y-10 mx-auto">
        <h2 className="px-4 sm:px-6 lg:px-8 mx-auto text-center text-5xl sm:text-6xl font-semibold">
          <Trans
            id="s_zDAe"
            components={{
              0: <span className="inline-block" />,
            }}
          />
        </h2>
        <div className="px-4 sm:px-6 lg:px-8 w-full max-w-none xl:max-w-5xl mx-auto flex items-center justify-center">
          <ul className="mx-auto w-fit sm:mx-0 sm:w-full grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                text: _({
                  id: "dftmgu",
                }),
                shorterText: _({
                  id: "B94Hx2",
                }),
                icon: WidgetsIcon,
              },
              {
                text: _({
                  id: "65XUfL",
                }),
                shorterText: _({
                  id: "65XUfL",
                }),
                icon: WidthHeightView16,
              },
              {
                text: _({
                  id: "gJ_REq",
                }),
                shorterText: _({
                  id: "40XiIe",
                }),
                icon: SparkleQuillIcon,
              },
              {
                text: _({
                  id: "1D-V-f",
                }),
                shorterText: _({
                  id: "LG2e24",
                }),
                icon: ShareIcon,
              },
            ].map((item, index) => (
              <li
                className="text-start md:text-center flex md:items-center md:justify-center gap-2 text-sm font-medium"
                key={index}
              >
                <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
                <span className="sm:block hidden">{item.text}</span>
                <span className="block sm:hidden">{item.shorterText}</span>
              </li>
            ))}
          </ul>
        </div>
        <WebSearchDemo />
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="plugins"
          onClick={helper}
          className="group w-fit"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </div>
      <LandingSectionSpacer />
      <div className="px-4 sm:px-6 lg:px-8 mx-auto space-y-10 max-w-6xl">
        <div className="grid grid-cols-1 @[860px]:grid-cols-2 gap-10 sm:gap-16">
          <div className="gap-4 flex flex-col">
            <PillBadge>
              <GradientDot />
              <Trans id="nKiOIS" />
            </PillBadge>
            <h2 className="text-start text-5xl sm:text-6xl font-semibold">
              <Trans
                id="WydMIq"
                components={{
                  0: <span className="inline-block" />,
                }}
              />
            </h2>
            <div className="ms-8 @[860px]:block hidden w-[300px] aspect-square">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/McnjaoL.webp"
              />
            </div>
          </div>
          <div className="flex flex-col gap-8 @[860px]:mt-16">
            {[
              {
                title: _({
                  id: "kS-qp0",
                }),
                icon: DatabaseKeyIcon,
                description: _({
                  id: "91xk7U",
                }),
              },
              {
                title: _({
                  id: "lNEINd",
                }),
                icon: DocumentBlockedIcon,
                description: _({
                  id: "oi9JHD",
                }),
              },
              {
                title: _({
                  id: "J4n8Y4",
                }),
                icon: PasswordFieldIcon,
                description: _({
                  id: "DeOuPK",
                }),
              },
            ].map((item, index) => (
              <div className="text-start flex flex-col gap-1" key={index}>
                <item.icon className="text-slate-500 w-5 h-5 shrink-0" />
                <h5 className="text-2xl sm:text-3xl font-medium">
                  {item.title}
                </h5>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="security"
          onClick={helper}
          className="w-fit mx-auto group"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </div>
      <LandingSectionSpacer />
      <div
        id="home-customers-reviews"
        className="px-4 sm:px-6 lg:px-8 mx-auto space-y-10 max-w-6xl"
      >
        <div className="text-start gap-4 flex flex-col">
          <PillBadge>
            <GradientDot />
            <Trans id="VUZDlr" />
          </PillBadge>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between gap-5 md:gap-10">
            <Stack2>
              <h2 className="text-5xl sm:text-6xl font-semibold">
                <Trans id="43OfE5" />
              </h2>
              <p className="text-slate-700 text-base">
                <Trans id="xigP7E" />
              </p>
            </Stack2>
            <IncludeDarkModeView size="small" />
          </div>
        </div>
        <TestimonialsCarousel />
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="testimonials"
          onClick={helper}
          className="w-fit mx-auto group"
        >
          {ctaText ||
            _({
              id: "6arQoE",
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </div>
      <LandingSectionSpacer />
      <_Viewb />
      {showFooter ? (
        <MarketingFooter
          handleBuyLicenseKey={helper}
          handleTryForFree={() => setOpen(false)}
        />
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
  return withPopup ? (
    <ReactJsxRuntime.Fragment>
      <Transition show={open} as={React.Fragment} afterLeave={onClosed}>
        <Dialog
          data-element-id="landing-dialog"
          as="div"
          className="relative z-[100] antialiased"
          onClose={() => setOpen(false)}
        >
          <TransitionChild
            as={React.Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-60 transition-opacity" />
          </TransitionChild>
          <div className="@container antialiased fixed inset-0">
            <div className="text-slate-900 flex items-end justify-center text-center sm:items-center sm:p-0">
              <TransitionChild
                as={React.Fragment}
                enter="ease-out duration-700"
                enterFrom="opacity-0 translate-y-40"
                enterTo="opacity-100 translate-y-0"
                leave="ease-in duration-300"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-40"
              >
                <Root type="none" className="w-screen h-screen">
                  <Viewport className="w-full h-full relative z-50">
                    <DialogPanel
                      data-element-id="landing-dialog-panel"
                      className="@container relative transform rounded-t-2xl sm:rounded-t-[45px] h-full bg-white transition-all max-w-6xl 0 mt-16 sm:mt-8 sm:mx-6 lg:mx-16 xl:mx-auto"
                    >
                      {callback()}
                    </DialogPanel>
                    <LandingCloseButton onClick={() => setOpen(false)}>
                      <SmallCloseIcon className="w-6 h-6 shrink-0" />
                    </LandingCloseButton>
                  </Viewport>
                  <ScrollAreaScrollbar
                    className="flex touch-none p-0.5 rounded-full bg-gray-100 transition-colors duration-150 ease-out hover:bg-gray-200 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2.5 dark:bg-transparent"
                    orientation="vertical"
                  >
                    <ScrollAreaThumb className="flex-1 bg-gray-400 rounded-full relative dark:bg-zinc-700" />
                  </ScrollAreaScrollbar>
                </Root>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </Transition>
    </ReactJsxRuntime.Fragment>
  ) : (
    callback()
  );
}
