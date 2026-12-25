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
  FeatureCard,
  landingCustomerLogos,
  PanelLayoutIcon,
  SparkleQuillIcon,
  DatabaseKeyIcon,
  DocumentBlockedIcon,
  PasswordFieldIcon,
} from "../ChatPage.jsx";
import { SmallCloseIcon } from "../icons/ReactIconsFiveGlyphPack.jsx";
import { WidgetsIcon } from "../icons/CloudOffAndGridIcons.jsx";
import { SpriteImage, useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { trackVercelEvent } from "../Account.jsx";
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
import { Fragment, useState } from "react";
import { LandingSaleBannerButton } from "./LandingSaleBannerButton.jsx";
import { ReviewSiteBadges } from "./ReviewSiteBadges.jsx";
import "./OrbitingCircles.jsx";
import { SparklesText } from "./SparklesText.jsx";
import "./ModelComparisonDemo.jsx";
import "./ConnectorSetupDemo.jsx";
import "./AlternatingArrows.jsx";
import "./DeepResearchDemo.jsx";
import { WebSearchDemo } from "./WebSearchDemo.jsx";
import { TestimonialsCarousel } from "./TestimonialsCarousel.jsx";
import { MarketingFooter } from "./MarketingFooter.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Button } from "../components/ui/Button.jsx";
import { GradientDot } from "../components/common/GradientDot.jsx";
import { BottomBannerImage } from "../components/common/BottomBannerImage.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { GradientDotBadge } from "../components/blocks/GradientDotBadge.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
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
  const { _ } = useLingui();
  const { localizeHref } = useSiteLocale();
  const handleThemedButtonClick = () => {
    trackVercelEvent("landing-get-lifetime-license-clicked");
    setOpenBuy(true);
  };
  function _Viewf({ title, items, className, showImageFirst = false }) {
    const [count, setCount] = useState(0);
    return (
      <Stack space="10" maxWidth="6xl" mx="auto">
        <h2 className="mx-auto text-center text-5xl sm:text-6xl font-semibold">
          {title}
        </h2>
        <Stack
          layout="grid"
          gap="8"
          fullWidth
          columnsAt1000="2"
          columns="1"
          className={joinClassNames(className)}
        >
          <Column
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
                  <SummaryLine
                    data-element-id="landing-feature-tab"
                    data-element-key={item.id}
                    onClick={(event) => {
                      event.preventDefault();
                      setCount(index);
                    }}
                    scale="xl"
                    layout="start"
                    py="2"
                    fullWidth
                    transition="colors"
                    cursor="pointer"
                    marker="none"
                    className={
                      count === index
                        ? "font-semibold text-slate-900"
                        : "font-medium text-slate-600 border-b border-slate-200"
                    }
                  >
                    {item.text}
                  </SummaryLine>
                  <Box
                    textAlign="start"
                    pb="2"
                    tone="captionSlate"
                    transition="all"
                    duration="300"
                    className={joinClassNames(
                      count === index ? "border-b-2 border-slate-900" : "",
                      count === index
                        ? "opacity-100 max-h-40"
                        : "opacity-0 max-h-0 overflow-hidden",
                    )}
                  >
                    {item.description}
                  </Box>
                  <Stack
                    layout="block"
                    fullWidth
                    position="relative"
                    mx="auto"
                    my="4"
                    fullHeight
                    maxWidth="xl"
                    className="@[1000px]:hidden aspect-[1420/1080]"
                  >
                    <Box
                      position="absolute"
                      rounded="2xl"
                      mx="auto"
                      overflow="hidden"
                      fill="slatePlain"
                      edges="all"
                      transition="opacity"
                      duration="300"
                      opacity={count === index ? "full" : "none"}
                      clickThrough={!(count === index)}
                      className="aspect-[1420/1080]"
                    >
                      <Stack
                        position="relative"
                        fullWidth
                        fullHeight
                        padding="2"
                      >
                        <Box
                          fullWidth
                          position="absolute"
                          fullHeight
                          fill="whiteGlassStrong"
                          edges="all"
                          className="-z-0 aspect-[1420/1080]"
                        />
                        <Stack
                          overflow="hidden"
                          noShrink
                          layer="10"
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
                    </Box>
                  </Stack>
                </details>
                {count !== index && (
                  <Box
                    edges="bottomStart"
                    fullWidth
                    position="absolute"
                    overflow="hidden"
                    className="h-[2px]"
                  >
                    <div className="w-full h-full bg-slate-900 -translate-x-full group-hover:translate-x-0 rtl:translate-x-full transition-transform duration-300 ease-out" />
                  </Box>
                )}
              </Stack>
            ))}
          </Column>
          <Box
            fullWidth
            position="relative"
            fullHeight
            hidden
            className={joinClassNames(
              "@[1000px]:block min-h-[300px] aspect-[1420/1080]",
              showImageFirst ? "sm:order-1" : "sm:order-2",
            )}
          >
            {items.map((item, index) => (
              <Box
                position="absolute"
                rounded="2xl"
                mx="auto"
                overflow="hidden"
                fill="slatePlain"
                edges="all"
                transition="opacity"
                duration="300"
                opacity={count === index ? "full" : "none"}
                clickThrough={!(count === index)}
                className="aspect-[1420/1080]"
                key={index}
              >
                <Stack position="relative" fullWidth fullHeight padding="2">
                  <Box
                    fullWidth
                    position="absolute"
                    fullHeight
                    fill="whiteGlassStrong"
                    edges="all"
                    className="-z-0 aspect-[1420/1080]"
                  />
                  <Stack
                    layer="10"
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
              </Box>
            ))}
          </Box>
        </Stack>
        <CenteredRow mx="auto" fullWidth>
          <ThemedButton
            data-element-id="landing-buy-license-button"
            data-element-key="feature-showcase"
            onClick={handleThemedButtonClick}
            group
            fitWidth
          >
            {ctaText ||
              _({
                id: "6arQoE" /* Get a lifetime license now */,
              })}
            <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
          </ThemedButton>
        </CenteredRow>
      </Stack>
    );
  }
  function _Viewb() {
    const { i18n, _: translate } = useLingui();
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
        <Heading
          layout="center"
          className="text-4xl sm:text-5xl"
          weight="semibold"
        >
          <Trans id="hN9FU1" /* Need more details? Gotcha */ />
        </Heading>
        <Stack
          style={{
            scrollbarWidth: "thin",
            msOverflowStyle: "thin",
            scrollbarColor: "#4b5563 #1a1c1f",
          }}
          maxWidth="6xl"
          mx="auto"
          overflow="xAuto"
        >
          <ul className="mx-auto w-[1600px] @[970px]:max-w-[950px] columns-6 @[970px]:columns-3 cursor-default">
            {featureGroups.map((featureGroup, index) => (
              <Row
                as="li"
                align="start"
                mb="1"
                transition="all"
                textSize={featureGroup?.type === "group" ? "base" : "sm"}
                weight={featureGroup?.type === "group" ? "semibold" : undefined}
                className={joinClassNames(
                  "text-slate-100",
                  featureGroup?.type === "group"
                    ? index === 0
                      ? ""
                      : "mt-5"
                    : "",
                )}
                key={index}
              >
                {i18n._(featureGroup.name)}
              </Row>
            ))}
          </ul>
        </Stack>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="all-features"
          onClick={handleThemedButtonClick}
          group
          fitWidth
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
    );
  }
  const renderBanner = () => (
    <>
      {withBanner ? (
        <LandingSaleBannerButton onClick={handleThemedButtonClick} />
      ) : null}
      {withHero ? (
        <>
          <div
            className={joinClassNames(
              "absolute h-[600px] w-full top-0 -z-10 opacity-60 bg-gradient-to-b from-blue-100 via-cyan-50 to-white",
              withPopup ? "rounded-t-2xl sm:rounded-t-[45px] " : "",
            )}
          />
          <Stack px="4" layer="60" mt="12" mtSm="24">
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
                <Text
                  tone="slateStrong"
                  weight="bold"
                  className="font-inter leading-10"
                >
                  Typing
                </Text>
                <Text
                  tone="accent"
                  weight="bold"
                  className="font-inter leading-10"
                >
                  Mind
                </Text>
              </div>
              {showFloatingTeamAd ? (
                <>
                  <div className="h-6 w-[2px] bg-gray-300" />
                  <Anchor
                    data-element-id="landing-team-solution-link"
                    target="_blank"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "VSZEwA" /* Explore our solution for teams */,
                    })}
                    href={localizeHref(
                      "https://custom.typingmind.com/?ref=typingmind",
                    )}
                    tone="grayFaint"
                    scale="sm"
                    weight="semibold"
                    block
                    line="transparent"
                    transition="some"
                    group
                    sideLine="bottom"
                    className="md:text-lg hover:text-gray-600 hover:border-b-blue-500 border-gray-400 hover:border-solid -mb-[2px]"
                  >
                    <Trans id="2OR4ny" /* For Teams */ />
                  </Anchor>
                </>
              ) : null}
            </Stack>
          </Stack>
          <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
            <Column
              px="4"
              pxSm="6"
              pxLg="8"
              pt="4"
              mx="auto"
              gapY="6"
              gapYSm="10"
            >
              <Stack space="3" mx="auto" className="sm:max-w-none">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                  <Trans
                    id="JkIU05"
                    /* The best <0> frontend for AI</0> */ components={{
                      0: (
                        <Text
                          style={{
                            color: "#3b82f6",
                            backgroundImage:
                              "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                            WebkitTextFillColor: "transparent",
                          }}
                          gradient
                          inlineBlock
                        />
                      ),
                    }}
                  />
                </h1>
                <p className="text-slate-800 text-lg sm:text-xl md:whitespace-nowrap">
                  <Trans
                    id="ppDL3t" /* Advanced chat UI for AI. All models in one place. Private and local. */
                  />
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
                  onClick={handleThemedButtonClick}
                  height="12"
                  group
                  className="!px-5 sm:!px-6"
                >
                  {ctaText ||
                    _({
                      id: "Wc4YZZ" /* Get a lifetime license */,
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
                    mutedText="light"
                    h="10"
                    outlineColor="slate"
                    scaleSm="base"
                    leading="normal"
                    hoverTone="blackPlain"
                    disabledFill="grayLight"
                    className="text-black/80 hover:bg-slate-200"
                  >
                    <Trans id="XjMylT" /* Try for free */ />
                  </Button>
                ) : null}
              </ResponsiveGrid>
              <Column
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
                      id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
                    })}
                  />
                </div>
                <Paragraph scale="sm" tone="captionSlate" layout="start">
                  <Trans
                    id="POlfVr"
                    /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                      0: <b className="text-slate-900" />,
                    }}
                  />
                </Paragraph>
              </Column>
              <ReviewSiteBadges />
              <GradientBackdrop />
            </Column>
          </div>
          <LandingSectionSpacer />
        </>
      ) : null}
      <LandingBuyLicenseButton
        p={handleThemedButtonClick}
        ctaText={ctaText}
        _={_}
      />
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
        <Column space="3" mx="auto" maxWidth="2xl" gap="1">
          <Heading
            level={3}
            scale="xl2"
            className="sm:text-3xl"
            weight="semibold"
            layout="center"
          >
            <Trans id="EWYcuO" /* Trusted by the world's top organizations */ />
          </Heading>
          <Paragraph scale="sm" className="text-slate-100">
            <Trans
              id="qjExl5" /* From universities and colleges, startups to Fortune 500 companies, TypingMind is the go-to... */
            />
          </Paragraph>
        </Column>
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
            <CenteredRow className="-m-2 md:-m-4" key={index}>
              <Box squareAspect w="24" grayscale className="sm:w-28">
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </Box>
            </CenteredRow>
          ))}
        </ResponsiveGrid>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="trusted-organizations"
          onClick={handleThemedButtonClick}
          group
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
      <Stack
        py="32"
        fill="slateFaint"
        px="4"
        pxSm="6"
        pxLg="8"
        mx="auto"
        space="10"
        spaceSm="16"
      >
        <Column gap="4" align="center" justify="center">
          <GradientDotBadge>
            <Trans id="I-dkiT" /* Powerful features */ />
          </GradientDotBadge>
          <h2 className="text-4xl sm:text-6xl font-semibold">
            <Trans
              id="z2hWhS"
              /* Bring more value to <0> every token</0> */ components={{
                0: (
                  <Text
                    style={{
                      color: "#3b82f6",
                      backgroundImage:
                        "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                      WebkitTextFillColor: "transparent",
                    }}
                    gradient
                  />
                ),
              }}
            />
          </h2>
          <Paragraph tone="slateBody" scale="base">
            <Trans
              id="CtE3I_" /* Advanced features to give you more control and power, effortlessly doubling your productiv... */
            />
          </Paragraph>
        </Column>
        <FeatureGrid className="@[1000px]:auto-rows-[7.2rem] !gap-6">
          <FeatureCard
            title={_({
              id: "4_xiC_" /* Artifacts */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jAc9Ep" /* Generate interactive and editable outputs, from documents and images to more complex codin... */,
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
                  id: "j6cF6m" /* Use LLMs with artifacts - Generate interactive and editable outputs, from documents and im... */,
                })}
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "xS1NB0" /* Project Folders */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "UBfqYL" /* Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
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
                  id: "zw0oWl" /* Projects - Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
                })}
                src="/assets/landing-page/project-settings-claude-anthropic.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "AD2cb3" /* Web search */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "XVe84B" /* Access real-time information from the internet to improve accuracy and expand AI knowledge */,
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
                  id: "2cucmB" /* Using web search - Access current online information with cited sources */,
                })}
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "S2nhz7" /* Text-to-speech, Voice input */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Mieyaz" /* Use voice commands and listen to AI responses */,
            })}
            className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-3 @[1000px]:row-end-5"
            contentSectionClassName="relative p-4 flex items-center justify-center overflow-hidden h-fit"
          >
            <Stack fullWidth mx="auto" squareAspect noShrink>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "_c9X-N" /* Text-to-speech, Voice input - Use voice commands and listen to AI responses */,
                })}
                src="/assets/landing-page/voice-input-and-text-to-speech.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "y-PYsn" /* Interactive Canvas editor */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "1B_wJd" /* Collaborate with AI on writing and coding beyond basic chat */,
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
            <SparklesText
              text={_({
                id: "Zty_IJ" /* Canvas */,
              })}
              className="text-transparent absolute inset-0 self-center"
            />
            <img
              loading="lazy"
              decoding="async"
              className="w-full overflow-hidden h-48 inset-x-0 absolute z-10 bottom-0"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "bXZ7F0" /* Chat with documents */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jJmaRb" /* Securely analyze and discuss uploaded documents */,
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
                  id: "R56-t9" /* Chat with documents - Chat with PDFs, images, and more. */,
                })}
                src="/assets/landing-page/chat-with-documents.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "vHBIc1" /* Easily manage all chats */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Plp849" /* Organize conversations with search, tags, filter and more */,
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
                  id: "ar-Mg5" /* Easily manage all chats - Organize conversations with search, tags, filter and more. */,
                })}
                src="/assets/landing-page/easily-manage-chats.webp"
              />
            </Stack>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </FeatureCard>
        </FeatureGrid>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="chat-management"
          onClick={handleThemedButtonClick}
          group
          fitWidth
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
      <LandingSectionSpacer />
      <LandingTrustpilotReviewLink
        _={_}
        p={handleThemedButtonClick}
        ctaText={ctaText}
      />
      <LandingSectionSpacer />
      <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="8">
        <CenteredRow
          mx="auto"
          fitWidth
          gap="2"
          px="3"
          py="1"
          rounded="full"
          className="ring-1 ring-slate-300"
          textSize="sm"
          weight="medium"
        >
          <GradientDot />
          <Trans id="qbgW-C" /* Highlights */ />
        </CenteredRow>
        <_Viewf
          title={
            <>
              <Trans
                id="2GPk5C"
                /* Build smart <0> AI agents</0> */ components={{
                  0: <Text inlineBlock />,
                }}
              />
            </>
          }
          items={[
            {
              text: _({
                id: "P3gmzM" /* Add your training files */,
              }),
              description: _({
                id: "dOgvOP" /* Upload documents, PDFs, or text files to train your AI agent with custom knowledge. Your a... */,
              }),
              image: "/assets/landing-page/upload-documents-for-ai-agents.webp",
            },
            {
              text: _({
                id: "2j50A2" /* Fetch real-time data with dynamic APIs */,
              }),
              description: _({
                id: "h9jyeu" /* Connect your agent to live data sources through APIs. Enable real-time information access... */,
              }),
              image:
                "/assets/landing-page/fetch-real-time-data-with-dynamic-context-via-api-for-ai-agents.webp",
            },
            {
              text: _({
                id: "xbmN3R" /* Interact with other systems via plugins */,
              }),
              description: _({
                id: "l2gLAg" /* Use plugins to boost AI agents with advanced skills like sending Slack notifications, acce... */,
              }),
              image: "/assets/landing-page/connect-plugins-for-ai-agents.webp",
            },
            {
              text: _({
                id: "1gfkzT" /* Assign any LLM for the agents */,
              }),
              description: _({
                id: "MECeFr" /* Designate a specific AI model to the agent, along with instructions and a custom prompt. L... */,
              }),
              image: "/assets/landing-page/assign-any-llms-for-ai-agents.webp",
            },
            {
              text: _({
                id: "W8qt-x" /* Prompt chaining */,
              }),
              description: _({
                id: "RErmq8" /* Create multi-step prompt chains that tag multiple AI agents into the flow. Each agent can... */,
              }),
              image: "/assets/landing-page/ai-agents-promt-chaining.webp",
            },
            {
              text: _({
                id: "c3nIan" /* Add a voice for the agent */,
              }),
              description: _({
                id: "7yyLtw" /* Give your AI agent a voice with text-to-speech capabilities. Enable natural voice interact... */,
              }),
              image:
                "/assets/landing-page/add-text-to-speech-to-ai-agents.webp",
            },
            {
              text: _({
                id: "iQILYA" /* Over 50 pre-built specialized AI Agents */,
              }),
              description: _({
                id: "-WzXb6" /* Enjoy our ready-to-use AI agents built for specific tasks with necessary plugins like Pro... */,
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
            /* Use plugins or <0> build your own</0> */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </h2>
        <CenteredRow
          px="4"
          pxSm="6"
          pxLg="8"
          fullWidth
          maxWidth="none"
          className="xl:max-w-5xl"
          mx="auto"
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
                  id: "dftmgu" /* Multiple plugins available */,
                }),
                shorterText: _({
                  id: "B94Hx2" /* Pre-built plugins */,
                }),
                icon: WidgetsIcon,
              },
              {
                text: _({
                  id: "65XUfL" /* Create any plugins */,
                }),
                shorterText: _({
                  id: "65XUfL" /* Create any plugins */,
                }),
                icon: PanelLayoutIcon,
              },
              {
                text: _({
                  id: "gJ_REq" /* Fully customizable outputs */,
                }),
                shorterText: _({
                  id: "40XiIe" /* Customizable outputs */,
                }),
                icon: SparkleQuillIcon,
              },
              {
                text: _({
                  id: "1D-V-f" /* Flexible to any integration */,
                }),
                shorterText: _({
                  id: "LG2e24" /* Easy integration */,
                }),
                icon: ShareIcon,
              },
            ].map((item, index) => (
              <Row
                as="li"
                textAlign="start"
                className="md:text-center"
                extraClassName="md:items-center md:justify-center"
                gap="2"
                textSize="sm"
                weight="medium"
                key={index}
                align="none"
              >
                <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
                <Text from="small" hidden>
                  {item.text}
                </Text>
                <Text block from="onlyPhone">
                  {item.shorterText}
                </Text>
              </Row>
            ))}
          </ResponsiveGrid>
        </CenteredRow>
        <WebSearchDemo />
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="plugins"
          onClick={handleThemedButtonClick}
          group
          fitWidth
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
      <LandingSectionSpacer />
      <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="10" maxWidth="6xl">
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
          <Column gap="4">
            <GradientDotBadge>
              <Trans id="nKiOIS" /* Privacy & Security */ />
            </GradientDotBadge>
            <Heading
              layout="start"
              className="text-5xl sm:text-6xl"
              weight="semibold"
            >
              <Trans
                id="WydMIq"
                /* Privacy-first <0>AI workspace</0> */ components={{
                  0: <Text inlineBlock />,
                }}
              />
            </Heading>
            <Box
              squareAspect
              hidden
              ms="8"
              className="@[860px]:block w-[300px]"
            >
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/McnjaoL.webp"
              />
            </Box>
          </Column>
          <Column gap="8" mtAt860="16">
            {[
              {
                title: _({
                  id: "kS-qp0" /* Data stored locally by default */,
                }),
                icon: DatabaseKeyIcon,
                description: _({
                  id: "91xk7U" /* Your data stays on your device by default, ensuring maximum privacy and security. */,
                }),
              },
              {
                title: _({
                  id: "lNEINd" /* No training on your data */,
                }),
                icon: DocumentBlockedIcon,
                description: _({
                  id: "oi9JHD" /* Your conversations are never used for AI training, guaranteeing complete confidentiality. */,
                }),
              },
              {
                title: _({
                  id: "J4n8Y4" /* Encryption with password */,
                }),
                icon: PasswordFieldIcon,
                description: _({
                  id: "DeOuPK" /* Secure your API credentials with password encryption for an extra layer of protection. */,
                }),
              },
            ].map((item, index) => (
              <Column textAlign="start" gap="1" key={index}>
                <item.icon className="text-slate-500 w-5 h-5 shrink-0" />
                <h5 className="text-2xl sm:text-3xl font-medium">
                  {item.title}
                </h5>
                <p className="text-slate-600">{item.description}</p>
              </Column>
            ))}
          </Column>
        </ResponsiveGrid>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="security"
          onClick={handleThemedButtonClick}
          group
          fitWidth
          mx="auto"
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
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
        maxWidth="6xl"
      >
        <Column textAlign="start" gap="4">
          <GradientDotBadge>
            <Trans id="VUZDlr" /* Testimonials */ />
          </GradientDotBadge>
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
                <Trans id="43OfE5" /* What our customers say */ />
              </h2>
              <Paragraph tone="slateBody" scale="base">
                <Trans
                  id="xigP7E" /* With hundreds of thousands of productive users using TypingMind daily, here's what they ha... */
                />
              </Paragraph>
            </Stack>
            <ReviewSiteBadges size="small" />
          </ResponsiveGrid>
        </Column>
        <TestimonialsCarousel />
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="testimonials"
          onClick={handleThemedButtonClick}
          group
          fitWidth
          mx="auto"
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Stack>
      <LandingSectionSpacer />
      <_Viewb />
      {showFooter ? (
        <MarketingFooter
          handleBuyLicenseKey={handleThemedButtonClick}
          handleTryForFree={() => setOpen(false)}
        />
      ) : null}
    </>
  );
  return withPopup ? (
    <>
      <Transition show={open} as={Fragment} afterLeave={onClosed}>
        <Dialog
          data-element-id="landing-dialog"
          as="div"
          className="relative z-[100] antialiased"
          onClose={() => setOpen(false)}
        >
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Box
              position="fixed"
              fill="black"
              edges="all"
              transition="opacity"
              className="bg-opacity-60"
            />
          </TransitionChild>
          <ContainerBox className="antialiased fixed inset-0">
            <Row
              tone="slateStrong"
              align="end"
              justify="center"
              textAlign="center"
              extraClassName="sm:items-center"
              paddingSm="0"
            >
              <TransitionChild
                as={Fragment}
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
                      {renderBanner()}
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
            </Row>
          </ContainerBox>
        </Dialog>
      </Transition>
    </>
  ) : (
    renderBanner()
  );
}
