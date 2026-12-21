import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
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
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { COMPLIANCE_BADGES } from "../state/ApplicationConstants.jsx";
import { TeamPromotionPanel } from "../marketing/TeamPromotionPanel.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { SiteLocaleHook } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { toast } from "react-hot-toast";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { OnVerifyRefreshKeyView } from "./OnVerifyRefreshKeyView.jsx";
import { PageFooterLinkView } from "./PageFooterLinkView.jsx";
import { MarketingLanguageSwitcherView } from "./MarketingLanguageSwitcherView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function MarketingFooter({
  handleBuyLicenseKey,
  handleTryForFree,
  showTeamAdCTA = true,
  showBuyCTA = true,
}) {
  let [value, setValue] = React.useState(""),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [refreshKey, setRefreshKey] = React.useState(0),
    [flag2, setFlag2] = React.useState(false),
    { i18n, _: _ } = useLingui(),
    { localizeHref, rememberPageLocale } = SiteLocaleHook(),
    handleSubmit = async (event) => {
      event.preventDefault();
      if (!flag && text)
        try {
          setFlag(true);
          let response = await fetch("/api/subsystems/subscribe-newsletter", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: value,
              cfToken: text,
            }),
          });
          if (!response.ok) {
            setFlag(false);
            let data = await response.json();
            toast.error(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
              }) ||
                _({
                  id: "kXRNtI",
                }),
              {
                duration: 5e3,
              },
            );
            return;
          }
          setFlag(false);
          setValue("");
          toast.success(
            _({
              id: "hIaynT",
            }),
            {
              duration: 5e3,
            },
          );
        } catch (error) {
          console.error("Error subscribing to newsletter:", error);
          setFlag(false);
          toast.error(
            _({
              id: "kXRNtI",
            }),
            {
              duration: 5e3,
            },
          );
        } finally {
          setText("");
          setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
        }
    };
  return (
    <ReactJsxRuntime.Fragment>
      {showTeamAdCTA ? <TeamPromotionPanel /> : null}
      {showBuyCTA ? (
        <ReactJsxRuntime.Fragment>
          <LandingSpacer />
          <section className="max-w-5xl px-4 sm:px-6 mx-auto">
            <div className="overflow-hidden relative bg-neutral-900 p-6 sm:p-16 rounded-3xl">
              <div className="z-10 relative grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-3 space-y-5">
                  <h2 className="md:text-start text-4xl sm:text-5xl tracking-tight font-medium text-white">
                    <Trans
                      id="1q5uLv"
                      components={{
                        0: <span className="inline-block" />,
                      }}
                    />
                  </h2>
                  <Stack
                    layout="row"
                    align="center"
                    justify="center"
                    gap="2"
                    className="md:justify-start"
                  >
                    <ThemedButton
                      data-element-id="page-footer-buy-license-button"
                      onClick={() => {
                        rememberPageLocale();
                        handleBuyLicenseKey?.();
                      }}
                      className="group w-fit"
                    >
                      <Trans id="Wc4YZZ" />
                    </ThemedButton>
                    {handleTryForFree ? (
                      <ThemedButton
                        data-element-id="page-footer-try-free-button"
                        onClick={handleTryForFree}
                        className="group w-fit"
                        theme="white"
                      >
                        <Trans id="XjMylT" />
                      </ThemedButton>
                    ) : null}
                  </Stack>
                </div>
                <Stack
                  layout="column"
                  gap="2"
                  className="md:col-span-2 lg:gap-4"
                >
                  <Text
                    as="p"
                    scale="sm"
                    layout="start"
                    className="text-slate-200"
                  >
                    <Trans id="1eJWrj" />
                  </Text>
                  <form
                    data-element-id="page-footer-newsletter-form"
                    onSubmit={handleSubmit}
                    className="flex flex-wrap gap-2 items-center w-full"
                  >
                    <input
                      data-element-id="page-footer-newsletter-email-input"
                      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
                      placeholder={_({
                        id: "C3nD_1",
                      })}
                      type="email"
                      name="email"
                      id="email"
                      value={value}
                      onChange={(event) => setValue(event.target.value)}
                      onFocus={() => setFlag2(true)}
                      required={true}
                    />
                    <button
                      data-element-id="page-footer-newsletter-submit-button"
                      className="whitespace-nowrap sm:w-fit w-full rounded-md bg-slate-50 text-slate-900 border border-transparent px-3.5 py-2.5 text-sm font-semibold hover:bg-slate-200 active:bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      type="submit"
                      disabled={flag || (flag2 && !text)}
                    >
                      {flag
                        ? _({
                            id: "GDNcGc",
                          })
                        : _({
                            id: "qmm0gd",
                          })}
                    </button>
                    {flag2 ? (
                      <OnVerifyRefreshKeyView
                        onVerify={setText}
                        refreshKey={refreshKey}
                      />
                    ) : null}
                  </form>
                </Stack>
              </div>
              <div className="absolute top-0 -end-10 md:-top-10">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/assets/landing-page/YCMCbxm.webp"
                  className="sm:w-32 sm:h-32 w-20 h-20"
                />
              </div>
            </div>
          </section>
        </ReactJsxRuntime.Fragment>
      ) : null}
      <LandingSpacer />
      <footer className="bg-neutral-900 text-white pt-10 pb-10 sm:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-4 xl:grid-cols-5 gap-8">
            <div className="col-span-1 gap-6 flex flex-col">
              <Stack layout="column" gap="2">
                <div className="cursor-default flex items-center gap-2 px-2 py-1.5 text-xl font-semibold rounded-xl">
                  <div className="w-10 h-10 shrink-0 rounded-xl overflow-hidden">
                    <img
                      loading="lazy"
                      decoding="async"
                      src="/logo.png"
                      alt="TypingMind"
                      className="w-10 h-10 shrink-0"
                    />
                  </div>
                  <span>
                    Typing<span className="text-blue-500">Mind</span>
                  </span>
                </div>
                <Text
                  as="p"
                  scale="sm"
                  layout="start"
                  className="text-gray-300"
                >
                  <Trans id="Y5Q-jJ" />
                </Text>
              </Stack>
              <ul className="relative z-10 flex flex-row items-center">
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
                    <Text as="span" srOnly>
                      {socialLink.name}
                    </Text>
                  </li>
                ))}
              </ul>
              <ul className="flex items-center gap-2">
                {COMPLIANCE_BADGES.map((item) => (
                  <li className="h-14 w-14 aspect-square" key={item.name}>
                    <SpriteImage
                      alt={item.name}
                      src={item.link}
                      className="block h-14 w-14 aspect-square shrink-0"
                    />
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-4">
                <li>
                  <Text as="span" layout="rowStart" className="text-yellow-400">
                    {[...[, , , , ,].keys()].map((item) => (
                      <StarIcon className="h-4 w-4 shrink-0" key={item} />
                    ))}
                  </Text>
                </li>
                {REVIEW_SITE_BADGES.map(({ name, stars, smallLogo }) => (
                  <li
                    className="flex items-center gap-2 text-sm cursor-default"
                    key={name}
                  >
                    <Text as="span" noShrink block className="w-5">
                      <SpriteImage
                        src={smallLogo}
                        className="block w-full h-full"
                      />
                    </Text>
                    <p>
                      <Trans
                        id="uTy7Fp"
                        values={{
                          stars,
                          name,
                        }}
                      />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-3 xl:col-span-4 columns-2 sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PageFooterLinkView({
                name: _({
                  id: "N0qXpE",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: iconEntries,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "uyJsf6",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCompanyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "s-MGs7",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerBlogLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "Q_eZYF",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerLegalLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "FvET-4",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: [...teamExamples, ...industryExamples],
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "5xK1jE",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCaseStudyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "9d6Ymc",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerToolLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: _({
                  id: "KkOthv",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: guideLinks,
              })}
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 gap-2 flex flex-col md:flex-row justify-between items-center">
            <MarketingLanguageSwitcherView tone="dark" anchor="top start" />
            <Text as="p" scale="sm" className="text-gray-300">
              <Trans
                id="M3uJX7"
                values={{
                  currentYear: xl,
                }}
              />
            </Text>
            <a
              data-element-id="page-footer-status-link"
              target="_blank"
              href="https://status.typingmind.ai/"
              className="flex items-center gap-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              <Text as="span" scale="sm" className="text-gray-300">
                <Trans id="UQbwrz" />
              </Text>
            </a>
          </div>
        </div>
      </footer>
    </ReactJsxRuntime.Fragment>
  );
}
