import { ShareIcon } from "../icons/ShareIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { LandingBuyLicenseButton } from "./LandingPageViews/LandingBuyLicenseButton.jsx";
import { LandingTrustpilotReviewLink } from "./LandingPageViews/LandingTrustpilotReviewLink.jsx";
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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { GradientDot } from "../components/common/GradientDot.jsx";
import { BottomBannerImage } from "../components/common/BottomBannerImage.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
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
      <Stack space="10" className="max-w-6xl" mx="auto">
        <h2 className="mx-auto text-center text-5xl sm:text-6xl font-semibold">
          {title2}
        </h2>
        <Stack
          layout="grid"
          gap="8"
          fullWidth
          columnsAt1000="2"
          columns="1"
          className={joinClassNames(className)}
        >
          <Stack
            layout="column"
            gapY="2"
            className={joinClassNames(
              showImageFirst ? "sm:order-2" : "sm:order-1",
            )}
          >
            {items.map((item, index) => (
              <Stack position="relative" group key={index}>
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
                      <Stack
                        position="relative"
                        fullWidth
                        fullHeight
                        padding="2"
                      >
                        <div className="bg-white/20 inset-0 w-full h-full absolute -z-0 aspect-[1420/1080]" />
                        <Stack
                          overflow="hidden"
                          noShrink
                          className="z-10"
                          position="relative"
                          extraClassName="aspect-[1420/1080]"
                          fullWidth
                          padding="2"
                        >
                          <img
                            loading="lazy"
                            decoding="async"
                            src={item.image}
                            alt={item.text}
                            className="w-full aspect-[1420/1080]"
                          />
                        </Stack>
                      </Stack>
                    </div>
                  </div>
                </details>
                {count !== index && (
                  <div className="absolute bottom-0 start-0 w-full h-[2px] overflow-hidden">
                    <div className="w-full h-full bg-slate-900 -translate-x-full group-hover:translate-x-0 rtl:translate-x-full transition-transform duration-300 ease-out" />
                  </div>
                )}
              </Stack>
            ))}
          </Stack>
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
                <Stack position="relative" fullWidth fullHeight padding="2">
                  <div className="bg-white/20 inset-0 w-full h-full absolute -z-0 aspect-[1420/1080]" />
                  <Stack
                    className="z-10"
                    position="relative"
                    extraClassName="aspect-[1420/1080]"
                    fullWidth
                    padding="2"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={item.text}
                      className="w-full aspect-[1420/1080]"
                    />
                  </Stack>
                </Stack>
              </div>
            ))}
          </div>
        </Stack>
        <Stack layout="row" align="center" justify="center" mx="auto" fullWidth>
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
        </Stack>
      </Stack>
    );
  }
  function _Viewb() {
    let { i18n, _: _10 } = useLingui();
    return (
      <Stack
        as="section"
        position="relative"
        className="bg-neutral-900"
        px="4"
        pxSm="6"
        pxLg="8"
        py="14"
        pySm="20"
        space="10"
        spaceSm="16"
        extraClassName="text-white"
        overflow="hidden"
      >
        <Text
          as="h2"
          layout="center"
          className="text-4xl sm:text-5xl"
          weight="semibold"
        >
          <Trans id="hN9FU1" />
        </Text>
        <Stack
          style={{
            scrollbarWidth: "thin",
            msOverflowStyle: "thin",
            scrollbarColor: "#4b5563 #1a1c1f",
          }}
          className="max-w-6xl"
          mx="auto"
          overflow="xAuto"
        >
          <ul className="mx-auto w-[1600px] @[970px]:max-w-[950px] columns-6 @[970px]:columns-3 cursor-default">
            {featureGroups.map((featureGroup, index) => (
              <Stack
                as="li"
                layout="row"
                align="start"
                mb="1"
                className={joinClassNames(
                  "text-slate-100 transition-all",
                  featureGroup?.type === "group"
                    ? "text-base font-semibold"
                    : "text-sm",
                  featureGroup?.type === "group"
                    ? index === 0
                      ? ""
                      : "mt-5"
                    : "",
                )}
                key={index}
              >
                {i18n._(featureGroup.name)}
              </Stack>
            ))}
          </ul>
        </Stack>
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
      </Stack>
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
          <Stack px="4" className="z-[60]" mt="12" mtSm="24">
            <Stack
              justify="start"
              align="center"
              gapX="2"
              gapXMd="2"
              layout="inline"
            >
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
                  <a
                    data-element-id="landing-team-solution-link"
                    target="_blank"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "VSZEwA",
                    })}
                    href={localizeHref(
                      "https://custom.typingmind.com/?ref=typingmind",
                    )}
                    className="block text-sm md:text-lg text-gray-400 font-semibold hover:text-gray-600 transition hover:border-b-blue-500 border-gray-400 hover:border-solid border-transparent border-b -mb-[2px] group"
                  >
                    <Trans id="2OR4ny" />
                  </a>
                </ReactJsxRuntime.Fragment>
              ) : null}
            </Stack>
          </Stack>
          <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
            <Stack
              px="4"
              pxSm="6"
              pxLg="8"
              pt="4"
              mx="auto"
              layout="column"
              gapY="6"
              gapYSm="10"
            >
              <Stack space="3" mx="auto" className="sm:max-w-none">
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
              </Stack>
              <ResponsiveGrid
                columns={1}
                gap={2}
                mx="auto"
                className="max-w-sm"
                align="center"
                justify="center"
              >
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
                  <Button
                    data-element-id="landing-try-free-button"
                    style={{
                      color: "#000",
                    }}
                    onClick={() => {
                      trackVercelEvent("landing-try-for-free-clicked");
                      onTryNow();
                    }}
                    theme="transparent"
                    rounded="xl"
                    weight="semibold"
                    layout="inlineCenter"
                    gap="1.5"
                    transition="colors"
                    scale="sm"
                    padding="wide"
                    align="center"
                    antialiased
                    outlineOffset
                    className="text-black/80 hover:text-black hover:bg-slate-200 focus-visible:outline-slate-900 sm:text-base leading-normal disabled:text-neutral-400 disabled:bg-gray-200 h-10"
                  >
                    <Trans id="XjMylT" />
                  </Button>
                ) : null}
              </ResponsiveGrid>
              <Stack
                layout="column"
                align="center"
                justify="center"
                gap="2"
                mx="auto"
                responsiveRow
              >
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
                <Text
                  as="p"
                  scale="sm"
                  className="text-slate-600"
                  layout="start"
                >
                  <Trans
                    id="POlfVr"
                    components={{
                      0: <b className="text-slate-900" />,
                    }}
                  />
                </Text>
              </Stack>
              <IncludeDarkModeView />
              <GradientBackdrop />
            </Stack>
          </div>
          <LandingSectionSpacer />
        </ReactJsxRuntime.Fragment>
      ) : null}
      <LandingBuyLicenseButton p={helper} ctaText={ctaText} m={_} />
      <LandingSectionSpacer />
      <Stack
        as="section"
        className="bg-neutral-900"
        px="4"
        pxSm="6"
        pxLg="8"
        py="10"
        pySm="16"
        space="10"
        spaceSm="16"
        extraClassName="text-white"
      >
        <Stack
          space="3"
          mx="auto"
          className="max-w-2xl"
          layout="column"
          gap="1"
        >
          <Text
            as="h3"
            scale="xl2"
            className="sm:text-3xl"
            weight="semibold"
            layout="center"
          >
            <Trans id="EWYcuO" />
          </Text>
          <Text as="p" scale="sm" className="text-slate-100">
            <Trans id="qjExl5" />
          </Text>
        </Stack>
        <ResponsiveGrid
          columns={{
            base: 2,
            "@540": 5,
          }}
          align="center"
          justify="center"
          mx="auto"
        >
          {landingCustomerLogos.map((landingCustomerLogo, index) => (
            <Stack
              layout="row"
              align="center"
              justify="center"
              className="-m-2 md:-m-4"
              key={index}
            >
              <div className="w-24 sm:w-28 grayscale aspect-square">
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </div>
            </Stack>
          ))}
        </ResponsiveGrid>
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
      </Stack>
      <Stack
        py="32"
        className="bg-slate-50"
        px="4"
        pxSm="6"
        pxLg="8"
        mx="auto"
        space="10"
        spaceSm="16"
      >
        <Stack gap="4" layout="column" align="center" justify="center">
          <Stack
            fitWidth
            layout="row"
            align="center"
            justify="center"
            gap="2"
            px="3"
            py="1"
            rounded="full"
            className="ring-1 ring-slate-300"
            textSize="sm"
            weight="medium"
          >
            <GradientDot />
            <Trans id="I-dkiT" />
          </Stack>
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
          <Text as="p" className="text-slate-700" scale="base">
            <Trans id="CtE3I_" />
          </Text>
        </Stack>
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
            <Stack fullHeight squareAspect>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/use-llms-with-artifacts.webp"
                alt={_({
                  id: "j6cF6m",
                })}
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
            <Stack
              className="max-w-[450px]"
              fullWidth
              mx="auto"
              squareAspect
              noShrink
            >
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "zw0oWl",
                })}
                src="/assets/landing-page/project-settings-claude-anthropic.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
            <Stack
              className="max-w-[450px]"
              fullWidth
              mx="auto"
              squareAspect
              noShrink
            >
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/using-web-search.webp"
                alt={_({
                  id: "2cucmB",
                })}
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
            <Stack fullWidth mx="auto" squareAspect noShrink>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "_c9X-N",
                })}
                src="/assets/landing-page/voice-input-and-text-to-speech.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
            <Stack
              className="max-w-[450px]"
              fullWidth
              mx="auto"
              squareAspect
              noShrink
            >
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/interactive-canvas-editor-chatgpt.webp"
              />
            </Stack>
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
            <Stack
              className="max-w-[450px]"
              fullWidth
              mx="auto"
              squareAspect
              noShrink
            >
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "R56-t9",
                })}
                src="/assets/landing-page/chat-with-documents.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
            <Stack
              className="max-w-[450px]"
              fullWidth
              mx="auto"
              squareAspect
              noShrink
            >
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "ar-Mg5",
                })}
                src="/assets/landing-page/easily-manage-chats.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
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
      </Stack>
      <LandingSectionSpacer />
      <LandingTrustpilotReviewLink m={_} p={helper} ctaText={ctaText} />
      <LandingSectionSpacer />
      <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="8">
        <Stack
          mx="auto"
          fitWidth
          layout="row"
          align="center"
          justify="center"
          gap="2"
          px="3"
          py="1"
          rounded="full"
          className="ring-1 ring-slate-300"
          textSize="sm"
          weight="medium"
        >
          <GradientDot />
          <Trans id="qbgW-C" />
        </Stack>
        <_Viewf
          title={
            <ReactJsxRuntime.Fragment>
              <Trans
                id="2GPk5C"
                components={{
                  0: <Text inlineBlock />,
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
      </Stack>
      <LandingSectionSpacer />
      <Stack space="10" mx="auto">
        <h2 className="px-4 sm:px-6 lg:px-8 mx-auto text-center text-5xl sm:text-6xl font-semibold">
          <Trans
            id="s_zDAe"
            components={{
              0: <Text inlineBlock />,
            }}
          />
        </h2>
        <Stack
          px="4"
          pxSm="6"
          pxLg="8"
          fullWidth
          className="max-w-none xl:max-w-5xl"
          mx="auto"
          layout="row"
          align="center"
          justify="center"
        >
          <ResponsiveGrid
            as="ul"
            columns={{
              base: 2,
              md: 4,
            }}
            gap={4}
            className="mx-auto w-fit sm:mx-0 sm:w-full"
          >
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
              <Stack
                as="li"
                textAlign="start"
                className="md:text-center"
                layout="row"
                extraClassName="md:items-center md:justify-center"
                gap="2"
                textSize="sm"
                weight="medium"
                key={index}
              >
                <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
                <Text className="sm:block" hidden>
                  {item.text}
                </Text>
                <Text block className="sm:hidden">
                  {item.shorterText}
                </Text>
              </Stack>
            ))}
          </ResponsiveGrid>
        </Stack>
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
      </Stack>
      <LandingSectionSpacer />
      <Stack
        px="4"
        pxSm="6"
        pxLg="8"
        mx="auto"
        space="10"
        className="max-w-6xl"
      >
        <ResponsiveGrid
          columns={{
            base: 1,
            "@860": 2,
          }}
          gap={{
            base: 10,
            sm: 16,
          }}
        >
          <Stack gap="4" layout="column">
            <Stack
              fitWidth
              layout="row"
              align="center"
              justify="center"
              gap="2"
              px="3"
              py="1"
              rounded="full"
              className="ring-1 ring-slate-300"
              textSize="sm"
              weight="medium"
            >
              <GradientDot />
              <Trans id="nKiOIS" />
            </Stack>
            <Text
              as="h2"
              layout="start"
              className="text-5xl sm:text-6xl"
              weight="semibold"
            >
              <Trans
                id="WydMIq"
                components={{
                  0: <Text inlineBlock />,
                }}
              />
            </Text>
            <div className="ms-8 @[860px]:block hidden w-[300px] aspect-square">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/McnjaoL.webp"
              />
            </div>
          </Stack>
          <Stack layout="column" gap="8" mtAt860="16">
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
              <Stack textAlign="start" layout="column" gap="1" key={index}>
                <item.icon className="text-slate-500 w-5 h-5 shrink-0" />
                <h5 className="text-2xl sm:text-3xl font-medium">
                  {item.title}
                </h5>
                <p className="text-slate-600">{item.description}</p>
              </Stack>
            ))}
          </Stack>
        </ResponsiveGrid>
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
      </Stack>
      <LandingSectionSpacer />
      <Stack
        id="home-customers-reviews"
        px="4"
        pxSm="6"
        pxLg="8"
        mx="auto"
        space="10"
        className="max-w-6xl"
      >
        <Stack textAlign="start" gap="4" layout="column">
          <Stack
            fitWidth
            layout="row"
            align="center"
            justify="center"
            gap="2"
            px="3"
            py="1"
            rounded="full"
            className="ring-1 ring-slate-300"
            textSize="sm"
            weight="medium"
          >
            <GradientDot />
            <Trans id="VUZDlr" />
          </Stack>
          <ResponsiveGrid
            columns={{
              base: 1,
              md: 2,
            }}
            gap={{
              base: 5,
              md: 10,
            }}
            align="center"
            justify="between"
          >
            <Stack space="2">
              <h2 className="text-5xl sm:text-6xl font-semibold">
                <Trans id="43OfE5" />
              </h2>
              <Text as="p" className="text-slate-700" scale="base">
                <Trans id="xigP7E" />
              </Text>
            </Stack>
            <IncludeDarkModeView size="small" />
          </ResponsiveGrid>
        </Stack>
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
      </Stack>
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
          <ContainerBox className="antialiased fixed inset-0">
            <Stack
              className="text-slate-900"
              layout="row"
              align="end"
              justify="center"
              textAlign="center"
              extraClassName="sm:items-center"
              paddingSm="0"
            >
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
                    <button
                      data-element-id="landing-close-button"
                      className="fixed end-0 lg:end-8 xl:end-20 top-6 p-1 sm:p-0.5 sm:top-8 text-slate-50 z-10 text-sm bg-gray-900 rounded-s-lg sm:rounded-lg"
                      onClick={() => setOpen(false)}
                    >
                      <SmallCloseIcon className="w-6 h-6 shrink-0" />
                    </button>
                  </Viewport>
                  <ScrollAreaScrollbar
                    className="flex touch-none p-0.5 rounded-full bg-gray-100 transition-colors duration-150 ease-out hover:bg-gray-200 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2.5 dark:bg-transparent"
                    orientation="vertical"
                  >
                    <ScrollAreaThumb className="flex-1 bg-gray-400 rounded-full relative dark:bg-zinc-700" />
                  </ScrollAreaScrollbar>
                </Root>
              </TransitionChild>
            </Stack>
          </ContainerBox>
        </Dialog>
      </Transition>
    </ReactJsxRuntime.Fragment>
  ) : (
    callback()
  );
}
