import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useState } from "react";
import {
  LandingSpacer,
  socialLinks,
  iconEntries,
  footerCompanyLinks,
  footerBlogLinks,
  footerLegalLinks,
  teamExamples,
  industryExamples,
  footerCaseStudyLinks,
  footerToolLinks,
  guideLinks,
  currentYear as xl,
} from "../ChatPage.jsx";
import { REVIEW_SITE_BADGES } from "../ChatUtilities.jsx";
import { StarIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { SpriteImage, useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { COMPLIANCE_BADGES } from "../state/ApplicationConstants.jsx";
import { TeamPromotionPanel } from "../marketing/TeamPromotionPanel.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import { TurnstileWidget } from "./TurnstileWidget.jsx";
import { PageFooterLink } from "./PageFooterLink.jsx";
import { MarketingLanguageSwitcher } from "./MarketingLanguageSwitcher.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
export function MarketingFooter({
  handleBuyLicenseKey,
  handleTryForFree,
  showTeamAdCTA = true,
  showBuyCTA = true,
}) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [text, setText] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [showOnVerifyRefreshKey, setShowOnVerifyRefreshKey] = useState(false);
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isSubmitting && text) {
      try {
        setIsSubmitting(true);
        const response = await fetch("/api/subsystems/subscribe-newsletter", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            cfToken: text,
          }),
        });
        if (!response.ok) {
          setIsSubmitting(false);
          const responseData = await response.json();
          toast.error(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) ||
              _({
                id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
              }),
            {
              duration: 5e3,
            },
          );
          return;
        }
        setIsSubmitting(false);
        setEmail("");
        toast.success(
          _({
            id: "hIaynT" /* Successfully subscribed to the newsletter! */,
          }),
          {
            duration: 5e3,
          },
        );
      } catch (error) {
        console.error("Error subscribing to newsletter:", error);
        setIsSubmitting(false);
        toast.error(
          _({
            id: "kXRNtI" /* Failed to subscribe to the newsletter. Please try again. */,
          }),
          {
            duration: 5e3,
          },
        );
      } finally {
        setText("");
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
    }
  };
  return (
    <>
      {showTeamAdCTA ? <TeamPromotionPanel /> : null}
      {showBuyCTA ? (
        <>
          <LandingSpacer />
          <Stack as="section" className="max-w-5xl" px="4" pxSm="6" mx="auto">
            <Stack
              overflow="hidden"
              position="relative"
              className="bg-neutral-900"
              padding="6"
              paddingSm="16"
              rounded="3xl"
            >
              <ResponsiveGrid
                columns={{
                  base: 1,
                  md: 5,
                }}
                gap={6}
                className="z-10 relative"
              >
                <div className="md:col-span-3 space-y-5">
                  <h2 className="md:text-start text-4xl sm:text-5xl tracking-tight font-medium text-white">
                    <Trans
                      id="1q5uLv"
                      /* Set up your own <0> AI workspace now</0> */ components={{
                        0: <Text inlineBlock />,
                      }}
                    />
                  </h2>
                  <CenteredRow className="md:justify-start" gap="2">
                    <ThemedButton
                      data-element-id="page-footer-buy-license-button"
                      onClick={() => {
                        rememberPageLocale();
                        handleBuyLicenseKey?.();
                      }}
                      className="group w-fit"
                    >
                      <Trans id="Wc4YZZ" /* Get a lifetime license */ />
                    </ThemedButton>
                    {handleTryForFree ? (
                      <ThemedButton
                        data-element-id="page-footer-try-free-button"
                        onClick={handleTryForFree}
                        className="group w-fit"
                        theme="white"
                      >
                        <Trans id="XjMylT" /* Try for free */ />
                      </ThemedButton>
                    ) : null}
                  </CenteredRow>
                </div>
                <Column className="md:col-span-2" gap="2" gapLg="4">
                  <Paragraph
                    layout="start"
                    scale="sm"
                    className="text-slate-200"
                  >
                    <Trans
                      id="1eJWrj" /* Get notified about new features and future giveaways by subscribing to our newsletter 👇 */
                    />
                  </Paragraph>
                  <WrappingRow
                    as="form"
                    data-element-id="page-footer-newsletter-form"
                    onSubmit={handleSubmit}
                    gap="2"
                    align="center"
                    fullWidth
                  >
                    <input
                      data-element-id="page-footer-newsletter-email-input"
                      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
                      placeholder={_({
                        id: "C3nD_1" /* Enter your email */,
                      })}
                      type="email"
                      name="email"
                      id="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      onFocus={() => setShowOnVerifyRefreshKey(true)}
                      required={true}
                    />
                    <button
                      data-element-id="page-footer-newsletter-submit-button"
                      className="whitespace-nowrap sm:w-fit w-full rounded-md bg-slate-50 text-slate-900 border border-transparent px-3.5 py-2.5 text-sm font-semibold hover:bg-slate-200 active:bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      type="submit"
                      disabled={
                        isSubmitting || (showOnVerifyRefreshKey && !text)
                      }
                    >
                      {isSubmitting
                        ? _({
                            id: "GDNcGc" /* Subscribing */,
                          })
                        : _({
                            id: "qmm0gd" /* Notify Me */,
                          })}
                    </button>
                    {showOnVerifyRefreshKey ? (
                      <TurnstileWidget
                        onVerify={setText}
                        refreshKey={refreshKey}
                      />
                    ) : null}
                  </WrappingRow>
                </Column>
              </ResponsiveGrid>
              <div className="absolute top-0 -end-10 md:-top-10">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/assets/landing-page/YCMCbxm.webp"
                  className="sm:w-32 sm:h-32 w-20 h-20"
                />
              </div>
            </Stack>
          </Stack>
        </>
      ) : null}
      <LandingSpacer />
      <footer className="bg-neutral-900 text-white pt-10 pb-10 sm:pt-20">
        <Stack className="max-w-7xl" mx="auto" px="4" pxSm="6" space="12">
          <ResponsiveGrid
            columns={{
              base: 1,
              md: 4,
              xl: 5,
            }}
            gap={8}
          >
            <Column className="col-span-1" gap="6">
              <Column gap="2">
                <Row
                  cursor="default"
                  gap="2"
                  px="2"
                  py="1.5"
                  textSize="xl"
                  weight="semibold"
                  rounded="xl"
                >
                  <Stack
                    className="w-10 h-10"
                    noShrink
                    rounded="xl"
                    overflow="hidden"
                  >
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/logo.png"
                      alt="TypingMind"
                      className="w-10 h-10 shrink-0"
                    />
                  </Stack>
                  <span>
                    Typing<span className="text-blue-500">Mind</span>
                  </span>
                </Row>
                <Paragraph layout="start" className="text-gray-300" scale="sm">
                  <Trans id="Y5Q-jJ" /* Your personal AI workspace */ />
                </Paragraph>
              </Column>
              <Row
                as="ul"
                position="relative"
                className="z-10"
                extraClassName="flex-row"
              >
                {socialLinks.map((socialLink) => (
                  <li className="-ms-2" key={socialLink.name}>
                    <a
                      data-element-id="page-footer-social-link"
                      data-element-key={socialLink.link}
                      href={socialLink.link}
                      target="_blank"
                      className="text-gray-400 p-2 block hover:text-blue-500 transition-all"
                    >
                      <socialLink.icon className="h-5 w-5" />
                    </a>
                    <ScreenReaderText>{socialLink.name}</ScreenReaderText>
                  </li>
                ))}
              </Row>
              <Row as="ul" gap="2">
                {COMPLIANCE_BADGES.map((item) => (
                  <li className="h-14 w-14 aspect-square" key={item.name}>
                    <SpriteImage
                      alt={item.name}
                      src={item.link}
                      className="block h-14 w-14 aspect-square shrink-0"
                    />
                  </li>
                ))}
              </Row>
              <Column as="ul" gap="4">
                <li>
                  <Text layout="rowStart" className="text-yellow-400">
                    {[...[, , , , ,].keys()].map((item) => (
                      <StarIcon className="h-4 w-4 shrink-0" key={item} />
                    ))}
                  </Text>
                </li>
                {REVIEW_SITE_BADGES.map(({ name, stars, smallLogo }) => (
                  <Row
                    as="li"
                    gap="2"
                    textSize="sm"
                    cursor="default"
                    key={name}
                  >
                    <Text block className="w-5" noShrink>
                      <SpriteImage
                        src={smallLogo}
                        className="block w-full h-full"
                      />
                    </Text>
                    <p>
                      <Trans
                        id="uTy7Fp"
                        /* {stars} on {name} */ values={{
                          stars,
                          name,
                        }}
                      />
                    </p>
                  </Row>
                ))}
              </Column>
            </Column>
            <div className="col-span-3 xl:col-span-4 columns-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PageFooterLink({
                name: _({
                  id: "N0qXpE" /* Products */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: iconEntries,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "uyJsf6" /* About */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCompanyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "s-MGs7" /* Resources */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerBlogLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "Q_eZYF" /* Legal & Security */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerLegalLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "FvET-4" /* Use cases */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: [...teamExamples, ...industryExamples],
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "5xK1jE" /* Customer stories */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCaseStudyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "9d6Ymc" /* Free tools */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerToolLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLink({
                name: _({
                  id: "KkOthv" /* Guide */,
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: guideLinks,
              })}
            </div>
          </ResponsiveGrid>
          <Column
            borderTop
            className="border-gray-700"
            pt="8"
            gap="2"
            extraClassName="md:flex-row"
            justify="between"
            align="center"
          >
            <MarketingLanguageSwitcher tone="dark" anchor="top start" />
            <Paragraph className="text-gray-300" scale="sm">
              <Trans
                id="M3uJX7"
                /* Copyright © {currentYear}, All Rights Reserved */ values={{
                  currentYear: xl,
                }}
              />
            </Paragraph>
            <a
              data-element-id="page-footer-status-link"
              target="_blank"
              href="https://status.typingmind.ai/"
              className="flex items-center gap-2"
            >
              <Text position="relative" flex className="h-2 w-2">
                <Text
                  layout="inlineFlex"
                  rounded="full"
                  position="absolute"
                  fullWidth
                  className="animate-ping h-full bg-green-400 opacity-75"
                />
                <Text
                  position="relative"
                  layout="inlineFlex"
                  rounded="full"
                  className="h-2 w-2 bg-green-500"
                />
              </Text>
              <Text className="text-gray-300" scale="sm">
                <Trans id="UQbwrz" /* All systems operational */ />
              </Text>
            </a>
          </Column>
        </Stack>
      </footer>
    </>
  );
}
