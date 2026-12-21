import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import {
  LandingSpacer,
  socialLinks,
  h3,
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
export function MarketingFooter({
  handleBuyLicenseKey,
  handleTryForFree,
  showTeamAdCTA = true,
  showBuyCTA = true,
}) {
  let [n, i] = React.useState(""),
    [r, l] = React.useState(false),
    [o, d] = React.useState(""),
    [refreshKey, setRefreshKey] = React.useState(0),
    [m, x] = React.useState(false),
    { i18n, _: f } = useLingui(),
    { localizeHref, rememberPageLocale } = SiteLocaleHook(),
    v = async (e) => {
      e.preventDefault();
      if (!r && o)
        try {
          l(true);
          let e = await fetch("/api/subsystems/subscribe-newsletter", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: n,
              cfToken: o,
            }),
          });
          if (!e.ok) {
            l(false);
            let t = await e.json();
            toast.error(
              handleI18nMessage({
                i18n,
                message: t.userMessage,
              }) ||
                f({
                  id: "kXRNtI",
                }),
              {
                duration: 5e3,
              },
            );
            return;
          }
          l(false);
          i("");
          toast.success(
            f({
              id: "hIaynT",
            }),
            {
              duration: 5e3,
            },
          );
        } catch (error) {
          console.error("Error subscribing to newsletter:", error);
          l(false);
          toast.error(
            f({
              id: "kXRNtI",
            }),
            {
              duration: 5e3,
            },
          );
        } finally {
          d("");
          setRefreshKey((e) => e + 1);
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
                  <div className="justify-center md:justify-start flex items-center gap-2">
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
                  </div>
                </div>
                <div className="md:col-span-2 flex flex-col gap-2 lg:gap-4">
                  <p className="text-start text-sm text-slate-200">
                    <Trans id="1eJWrj" />
                  </p>
                  <form
                    data-element-id="page-footer-newsletter-form"
                    onSubmit={v}
                    className="flex flex-wrap gap-2 items-center w-full"
                  >
                    <input
                      data-element-id="page-footer-newsletter-email-input"
                      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
                      placeholder={f({
                        id: "C3nD_1",
                      })}
                      type="email"
                      name="email"
                      id="email"
                      value={n}
                      onChange={(e) => i(e.target.value)}
                      onFocus={() => x(true)}
                      required={true}
                    />
                    <button
                      data-element-id="page-footer-newsletter-submit-button"
                      className="whitespace-nowrap sm:w-fit w-full rounded-md bg-slate-50 text-slate-900 border border-transparent px-3.5 py-2.5 text-sm font-semibold hover:bg-slate-200 active:bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      type="submit"
                      disabled={r || (m && !o)}
                    >
                      {r
                        ? f({
                            id: "GDNcGc",
                          })
                        : f({
                            id: "qmm0gd",
                          })}
                    </button>
                    {m ? (
                      <OnVerifyRefreshKeyView
                        onVerify={d}
                        refreshKey={refreshKey}
                      />
                    ) : null}
                  </form>
                </div>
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
              <div className="flex flex-col gap-2">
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
                <p className="text-start text-gray-300 text-sm">
                  <Trans id="Y5Q-jJ" />
                </p>
              </div>
              <ul className="relative z-10 flex flex-row items-center">
                {socialLinks.map((e) => (
                  <li className="-ms-2" key={e.name}>
                    <a
                      data-element-id="page-footer-social-link"
                      data-element-key={e.link}
                      href={e.link}
                      target="_blank"
                      className="text-gray-400 p-2 block hover:text-blue-500 transition-all"
                    >
                      <e.icon className="h-5 w-5" />
                    </a>
                    <span className="sr-only">{e.name}</span>
                  </li>
                ))}
              </ul>
              <ul className="flex items-center gap-2">
                {COMPLIANCE_BADGES.map((e) => (
                  <li className="h-14 w-14 aspect-square" key={e.name}>
                    <SpriteImage
                      alt={e.name}
                      src={e.link}
                      className="block h-14 w-14 aspect-square shrink-0"
                    />
                  </li>
                ))}
              </ul>
              <ul className="flex flex-col gap-4">
                <li>
                  <span className="flex items-center justify-start text-yellow-400">
                    {[...[, , , , ,].keys()].map((e) => (
                      <StarIcon className="h-4 w-4 shrink-0" key={e} />
                    ))}
                  </span>
                </li>
                {REVIEW_SITE_BADGES.map(({ name, stars, smallLogo }) => (
                  <li
                    className="flex items-center gap-2 text-sm cursor-default"
                    key={name}
                  >
                    <span className="block w-5 shrink-0">
                      <SpriteImage
                        src={smallLogo}
                        className="block w-full h-full"
                      />
                    </span>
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
                name: f({
                  id: "N0qXpE",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: h3,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "uyJsf6",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCompanyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "s-MGs7",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerBlogLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "Q_eZYF",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerLegalLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "FvET-4",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: [...teamExamples, ...industryExamples],
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "5xK1jE",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerCaseStudyLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
                  id: "9d6Ymc",
                }),
                i18n,
                localizeHref,
                rememberPageLocale,
                data: footerToolLinks,
              })}
              <br className="sm:hidden block" />
              {PageFooterLinkView({
                name: f({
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
            <p className="text-gray-300 text-sm">
              <Trans
                id="M3uJX7"
                values={{
                  currentYear: xl,
                }}
              />
            </p>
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
              <span className="text-gray-300 text-sm">
                <Trans id="UQbwrz" />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </ReactJsxRuntime.Fragment>
  );
}
