import { ShareIcon } from "../../shared/icons/ShareIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.jsx";
import { LandingTrustpilotReviewLink } from "./LandingTrustpilotReviewLink.jsx";
import { featureGroups } from "./featureGroups.js";
import { GradientBackdrop } from "./GradientBackdrop.jsx";
import { LandingSectionSpacer } from "./LandingSectionSpacer.jsx";
import { FeatureGrid } from "./FeatureGrid.jsx";
import { landingCustomerLogos } from "./landingCustomerLogos.js";
import { PanelLayoutIcon } from "../../shared/icons/PanelLayoutIcon.jsx";
import { SparkleQuillIcon } from "../../shared/icons/SparkleQuillIcon.jsx";
import { DatabaseKeyIcon } from "../../shared/icons/DatabaseKeyIcon.jsx";
import { DocumentBlockedIcon } from "../../shared/icons/DocumentBlockedIcon.jsx";
import { PasswordFieldIcon } from "../authentication/PasswordFieldIcon.jsx";
import { SmallCloseIcon } from "../../shared/icons/ReactIconsFiveGlyphPack.js";
import { WidgetsIcon } from "../../shared/icons/CloudOffAndGridIcons.jsx";
import { SpriteImage, useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { trackVercelEvent } from "../account/accountHelpers.js";
import { useLingui, Trans } from "@lingui/react";
import { Transition, TransitionChild, Dialog } from "@headlessui/react";
import { Root, Viewport } from "@radix-ui/react-scroll-area";
import { Fragment, useState } from "react";
import { LandingSaleBannerButton } from "./LandingSaleBannerButton.jsx";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.jsx";
import { SparklesText } from "./SparklesText.jsx";
import { WebSearchDemo } from "./WebSearchDemo.jsx";
import { TestimonialsCarousel } from "./TestimonialsCarousel.jsx";
import { MarketingFooter } from "./MarketingFooter.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { GradientDot } from "../../shared/ui/common/GradientDot.jsx";
import { BottomBannerImage } from "../../shared/ui/common/BottomBannerImage.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { GradientDotBadge } from "../../shared/ui/blocks/GradientDotBadge.jsx";
import { LandingFadeSlide } from "../../shared/ui/layout/LandingFadeSlide.jsx";
import { LandingFrostedBackdrop } from "../../shared/ui/layout/LandingFrostedBackdrop.jsx";
import { LandingRingBadge } from "../../shared/ui/layout/LandingRingBadge.jsx";
import { LandingScreenshotFrame } from "../../shared/ui/layout/LandingScreenshotFrame.jsx";
import { LandingScreenshotInset } from "../../shared/ui/layout/LandingScreenshotInset.jsx";
import { LandingSection } from "../../shared/ui/layout/LandingSection.jsx";
import { LandingSquareFigure } from "../../shared/ui/layout/LandingSquareFigure.jsx";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.jsx";
import { SlidingArrowRight } from "../../shared/ui/icons/SlidingArrowRight.jsx";
import {
  AgentsFeatureCard,
  FeatureGroupList,
  FeatureSquareFigure,
  FeatureTabDescription,
  FeatureTabPictures,
  FeatureTabProgressFill,
  FeatureTabProgressTrack,
  FeatureTabStage,
  FeatureTopImage,
  LandingCheckGrid,
  LandingCheckRow,
  LandingCloseButton,
  LandingDialog,
  LandingDialogBackdrop,
  LandingDialogFrame,
  LandingFeatureColumn,
  LandingFeatureGrid,
  LandingFeatureTabSummary,
  LandingFooterCallRow,
  LandingLogoImage,
  LandingLogoMind,
  LandingLogoRow,
  LandingLogoSection,
  LandingLogoTyping,
  LandingPageHeading,
  LandingScrollThumb,
  LandingScrollbar,
  LandingSectionTitle,
  LandingSideFigure,
  LandingTeamSolutionLink,
  LandingTryFreeButton,
  ModelsFeatureCard,
  NeedMoreDetailsGotchaHeading,
  NeedMoreDetailsGotchaSection,
  PluginsFeatureCard,
  PowerfulFeaturesSection,
  PrivacyFeatureCard,
  PrivacyFirst0AiWorkspace0Heading,
  PromptsFeatureCard,
  TrustedByColumn,
  TrustedByHeading,
  TrustedByLogo,
  TrustedBySection,
  TryForFreeGrid,
  VoiceFeatureCard,
  WideFeatureCard,
} from "./LandingPageElements.jsx";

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
  function LandingFeatureTabs({
    title,
    items,
    className,
    showImageFirst = false,
  }) {
    const [openIndex, setOpenIndex] = useState(0);
    return (
      <Stack space="10" maxWidth="6xl" mx="auto">
        <LandingSectionTitle>{title}</LandingSectionTitle>
        <LandingFeatureGrid className={joinClassNames(className)}>
          <Column
            gapY="2"
            className={joinClassNames(
              showImageFirst ? "sm:order-2" : "sm:order-1",
            )}
          >
            {items.map((item, index) => (
              <Stack position="relative" group key={index}>
                <details
                  open={openIndex === index}
                  className={joinClassNames("group no-marker")}
                >
                  <LandingFeatureTabSummary
                    data-element-id="landing-feature-tab"
                    data-element-key={item.id}
                    onClick={(event) => {
                      event.preventDefault();
                      setOpenIndex(index);
                    }}
                    className={
                      openIndex === index
                        ? "font-semibold text-slate-900"
                        : "font-medium text-slate-600 border-b border-slate-200"
                    }
                  >
                    {item.text}
                  </LandingFeatureTabSummary>
                  <FeatureTabDescription
                    className={joinClassNames(
                      openIndex === index ? "border-b-2 border-slate-900" : "",
                      openIndex === index
                        ? "opacity-100 max-h-40"
                        : "opacity-0 max-h-0 overflow-hidden",
                    )}
                  >
                    {item.description}
                  </FeatureTabDescription>
                  <FeatureTabStage>
                    <LandingFadeSlide
                      opacity={openIndex === index ? "full" : "none"}
                      clickThrough={!(openIndex === index)}
                    >
                      <LandingScreenshotInset>
                        <LandingFrostedBackdrop />
                        <LandingScreenshotFrame overflow="hidden" noShrink>
                          <img
                            loading="lazy"
                            decoding="async"
                            src={item.image}
                            alt={item.text}
                            className="w-full aspect-[1420/1080]"
                          />
                        </LandingScreenshotFrame>
                      </LandingScreenshotInset>
                    </LandingFadeSlide>
                  </FeatureTabStage>
                </details>
                {openIndex !== index && (
                  <FeatureTabProgressTrack>
                    <FeatureTabProgressFill />
                  </FeatureTabProgressTrack>
                )}
              </Stack>
            ))}
          </Column>
          <FeatureTabPictures
            className={joinClassNames(
              "@[1000px]:block min-h-[300px] aspect-[1420/1080]",
              showImageFirst ? "sm:order-1" : "sm:order-2",
            )}
          >
            {items.map((item, index) => (
              <LandingFadeSlide
                opacity={openIndex === index ? "full" : "none"}
                clickThrough={!(openIndex === index)}
                key={index}
              >
                <LandingScreenshotInset>
                  <LandingFrostedBackdrop />
                  <LandingScreenshotFrame>
                    <img
                      loading="lazy"
                      decoding="async"
                      src={item.image}
                      alt={item.text}
                      className="w-full aspect-[1420/1080]"
                    />
                  </LandingScreenshotFrame>
                </LandingScreenshotInset>
              </LandingFadeSlide>
            ))}
          </FeatureTabPictures>
        </LandingFeatureGrid>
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
            <SlidingArrowRight />
          </ThemedButton>
        </CenteredRow>
      </Stack>
    );
  }
  function LandingFeatureListSection() {
    const { i18n, _: translate } = useLingui();
    return (
      <NeedMoreDetailsGotchaSection as="section">
        <NeedMoreDetailsGotchaHeading>
          <Trans id="hN9FU1" /* Need more details? Gotcha */ />
        </NeedMoreDetailsGotchaHeading>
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
          <FeatureGroupList>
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
          </FeatureGroupList>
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
          <SlidingArrowRight />
        </ThemedButton>
      </NeedMoreDetailsGotchaSection>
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
          <LandingLogoSection>
            <LandingLogoRow>
              <LandingLogoImage
                decoding="async"
                src="/logo.png"
                alt="TypingMind"
              />
              <div className="text-base md:text-xl">
                <LandingLogoTyping>Typing</LandingLogoTyping>
                <LandingLogoMind>Mind</LandingLogoMind>
              </div>
              {showFloatingTeamAd ? (
                <>
                  <div className="h-6 w-[2px] bg-gray-300" />
                  <LandingTeamSolutionLink
                    data-element-id="landing-team-solution-link"
                    target="_blank"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "VSZEwA" /* Explore our solution for teams */,
                    })}
                    href={localizeHref(
                      "https://custom.typingmind.com/?ref=typingmind",
                    )}
                  >
                    <Trans id="2OR4ny" /* For Teams */ />
                  </LandingTeamSolutionLink>
                </>
              ) : null}
            </LandingLogoRow>
          </LandingLogoSection>
          <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
            <LandingFeatureColumn>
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
              <TryForFreeGrid>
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
                  <SlidingArrowRight />
                </ThemedButton>
                {showTryFreeButton ? (
                  <LandingTryFreeButton
                    data-element-id="landing-try-free-button"
                    style={{
                      color: "#000",
                    }}
                    onClick={() => {
                      trackVercelEvent("landing-try-for-free-clicked");
                      onTryNow();
                    }}
                  >
                    <Trans id="XjMylT" /* Try for free */ />
                  </LandingTryFreeButton>
                ) : null}
              </TryForFreeGrid>
              <ResponsiveCenteredRow mx="auto">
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
              </ResponsiveCenteredRow>
              <ReviewSiteBadgeRow />
              <GradientBackdrop />
            </LandingFeatureColumn>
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
      <TrustedBySection as="section">
        <TrustedByColumn>
          <TrustedByHeading>
            <Trans id="EWYcuO" /* Trusted by the world's top organizations */ />
          </TrustedByHeading>
          <Paragraph scale="sm" className="text-slate-100">
            <Trans
              id="qjExl5" /* From universities and colleges, startups to Fortune 500 companies, TypingMind is the go-to... */
            />
          </Paragraph>
        </TrustedByColumn>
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
              <TrustedByLogo>
                <SpriteImage
                  src={landingCustomerLogo.src}
                  alt={landingCustomerLogo.name}
                  className="block w-24 sm:w-28 aspect-square"
                />
              </TrustedByLogo>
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
          <SlidingArrowRight />
        </ThemedButton>
      </TrustedBySection>
      <PowerfulFeaturesSection>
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
          <ModelsFeatureCard
            title={_({
              id: "4_xiC_" /* Artifacts */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jAc9Ep" /* Generate interactive and editable outputs, from documents and images to more complex codin... */,
            })}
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
          </ModelsFeatureCard>
          <PromptsFeatureCard
            title={_({
              id: "xS1NB0" /* Project Folders */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "UBfqYL" /* Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
            })}
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <LandingSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "zw0oWl" /* Projects - Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
                })}
                src="/assets/landing-page/project-settings-claude-anthropic.webp"
              />
            </LandingSquareFigure>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </PromptsFeatureCard>
          <AgentsFeatureCard
            title={_({
              id: "AD2cb3" /* Web search */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "XVe84B" /* Access real-time information from the internet to improve accuracy and expand AI knowledge */,
            })}
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <LandingSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/using-web-search.webp"
                alt={_({
                  id: "2cucmB" /* Using web search - Access current online information with cited sources */,
                })}
              />
            </LandingSquareFigure>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </AgentsFeatureCard>
          <PluginsFeatureCard
            title={_({
              id: "S2nhz7" /* Text-to-speech, Voice input */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Mieyaz" /* Use voice commands and listen to AI responses */,
            })}
            contentSectionClassName="relative p-4 flex items-center justify-center overflow-hidden h-fit"
          >
            <FeatureSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "_c9X-N" /* Text-to-speech, Voice input - Use voice commands and listen to AI responses */,
                })}
                src="/assets/landing-page/voice-input-and-text-to-speech.webp"
              />
            </FeatureSquareFigure>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </PluginsFeatureCard>
          <WideFeatureCard
            title={_({
              id: "y-PYsn" /* Interactive Canvas editor */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "1B_wJd" /* Collaborate with AI on writing and coding beyond basic chat */,
            })}
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <LandingSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/interactive-canvas-editor-chatgpt.webp"
              />
            </LandingSquareFigure>
            <SparklesText
              text={_({
                id: "Zty_IJ" /* Canvas */,
              })}
              className="text-transparent absolute inset-0 self-center"
            />
            <FeatureTopImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </WideFeatureCard>
          <VoiceFeatureCard
            title={_({
              id: "bXZ7F0" /* Chat with documents */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "jJmaRb" /* Securely analyze and discuss uploaded documents */,
            })}
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <LandingSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "R56-t9" /* Chat with documents - Chat with PDFs, images, and more. */,
                })}
                src="/assets/landing-page/chat-with-documents.webp"
              />
            </LandingSquareFigure>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </VoiceFeatureCard>
          <PrivacyFeatureCard
            title={_({
              id: "vHBIc1" /* Easily manage all chats */,
            })}
            titleClassName="text-xl sm:text-2xl"
            description={_({
              id: "Plp849" /* Organize conversations with search, tags, filter and more */,
            })}
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <LandingSquareFigure>
              <img
                loading="lazy"
                decoding="async"
                alt={_({
                  id: "ar-Mg5" /* Easily manage all chats - Organize conversations with search, tags, filter and more. */,
                })}
                src="/assets/landing-page/easily-manage-chats.webp"
              />
            </LandingSquareFigure>
            <BottomBannerImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/NCMncncHusmc.webp"
            />
          </PrivacyFeatureCard>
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
          <SlidingArrowRight />
        </ThemedButton>
      </PowerfulFeaturesSection>
      <LandingSectionSpacer />
      <LandingTrustpilotReviewLink
        _={_}
        p={handleThemedButtonClick}
        ctaText={ctaText}
      />
      <LandingSectionSpacer />
      <LandingSection space="8">
        <LandingRingBadge mx="auto">
          <GradientDot />
          <Trans id="qbgW-C" /* Highlights */ />
        </LandingRingBadge>
        <LandingFeatureTabs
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
      </LandingSection>
      <LandingSectionSpacer />
      <Stack space="10" mx="auto">
        <LandingPageHeading>
          <Trans
            id="s_zDAe"
            /* Use plugins or <0> build your own</0> */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </LandingPageHeading>
        <LandingFooterCallRow>
          <LandingCheckGrid
            as="ul"
            columns={{
              base: 2,
              md: 4,
            }}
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
              <LandingCheckRow as="li" key={index}>
                <item.icon className="text-blue-600 w-4 h-4 shrink-0 md:w-5 md:h-5" />
                <Text from="small" hidden>
                  {item.text}
                </Text>
                <Text block from="onlyPhone">
                  {item.shorterText}
                </Text>
              </LandingCheckRow>
            ))}
          </LandingCheckGrid>
        </LandingFooterCallRow>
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
          <SlidingArrowRight />
        </ThemedButton>
      </Stack>
      <LandingSectionSpacer />
      <LandingSection maxWidth="6xl">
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
            <PrivacyFirst0AiWorkspace0Heading>
              <Trans
                id="WydMIq"
                /* Privacy-first <0>AI workspace</0> */ components={{
                  0: <Text inlineBlock />,
                }}
              />
            </PrivacyFirst0AiWorkspace0Heading>
            <LandingSideFigure>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/McnjaoL.webp"
              />
            </LandingSideFigure>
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
          <SlidingArrowRight />
        </ThemedButton>
      </LandingSection>
      <LandingSectionSpacer />
      <LandingSection id="home-customers-reviews" maxWidth="6xl">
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
            <ReviewSiteBadgeRow size="small" />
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
          <SlidingArrowRight />
        </ThemedButton>
      </LandingSection>
      <LandingSectionSpacer />
      <LandingFeatureListSection />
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
            <LandingDialogBackdrop className="bg-opacity-60" />
          </TransitionChild>
          <ContainerBox className="antialiased fixed inset-0">
            <LandingDialogFrame>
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
                    <LandingDialog data-element-id="landing-dialog-panel">
                      {renderBanner()}
                    </LandingDialog>
                    <LandingCloseButton
                      data-element-id="landing-close-button"
                      onClick={() => setOpen(false)}
                    >
                      <SmallCloseIcon className="w-6 h-6 shrink-0" />
                    </LandingCloseButton>
                  </Viewport>
                  <LandingScrollbar orientation="vertical">
                    <LandingScrollThumb />
                  </LandingScrollbar>
                </Root>
              </TransitionChild>
            </LandingDialogFrame>
          </ContainerBox>
        </Dialog>
      </Transition>
    </>
  ) : (
    renderBanner()
  );
}
