import type { ComponentProps, Dispatch, MouseEvent, SetStateAction, SubmitEvent } from "react";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { Trans, useLingui } from "@lingui/react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { TurnstileWidget } from "../authentication/TurnstileWidget.tsx";

interface FooterSignUpPanelProps {
  rememberPageLocale: () => void;
  handleBuyLicenseKey: () => void;
  handleTryForFree: (event: MouseEvent<any>) => void;
  handleSubmit: (event: SubmitEvent<any>) => void;
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
  setShowOnVerifyRefreshKey: Dispatch<SetStateAction<boolean>>;
  isSubmitting: boolean;
  showOnVerifyRefreshKey: boolean;
  turnstileToken: string;
  setCfToken: Dispatch<SetStateAction<string>>;
  refreshKey: number;
}

export function FooterSignUpPanel({
  rememberPageLocale,
  handleBuyLicenseKey,
  handleTryForFree,
  handleSubmit,
  email,
  setEmail,
  setShowOnVerifyRefreshKey,
  isSubmitting,
  showOnVerifyRefreshKey,
  turnstileToken,
  setCfToken,
  refreshKey,
}: FooterSignUpPanelProps) {
  const { _: translate } = useLingui();
  return (
    <section className="max-w-5xl px-4 sm:px-6 mx-auto">
      <div className="overflow-hidden relative bg-neutral-900 p-6 sm:p-16 rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
          <div className="space-y-5 md:col-span-3">
            <h2 className="md:text-start text-4xl sm:text-5xl tracking-tight font-medium text-white">
              <Trans
                id="Set up your own <0> AI workspace now</0>"
                components={{
                  0: <span className="inline-block" />,
                }}
              />
            </h2>
            <div className="flex items-center justify-center md:justify-start gap-2">
              <ThemedButton
                data-element-id="page-footer-buy-license-button"
                onClick={() => {
                  rememberPageLocale();
                  handleBuyLicenseKey?.();
                }}
                className="group w-fit"
              >
                <Trans id="Get a lifetime license" />
              </ThemedButton>
              {handleTryForFree ? (
                <ThemedButton
                  data-element-id="page-footer-try-free-button"
                  onClick={handleTryForFree}
                  className="group w-fit"
                  theme="white"
                >
                  <Trans id="Try for free" />
                </ThemedButton>
              ) : null}
            </div>
          </div>
          <div className="flex flex-col md:col-span-2 gap-2 lg:gap-4">
            <p className="text-start text-sm text-slate-200">
              <Trans id="Get notified about new features and future giveaways by subscribing to our newsletter 👇" />
            </p>
            <form
              data-element-id="page-footer-newsletter-form"
              onSubmit={handleSubmit}
              className="flex flex-wrap gap-2 items-center w-full"
            >
              <PageFooterNewsletterEmailInput
                data-element-id="page-footer-newsletter-email-input"
                placeholder={translate("Enter your email")}
                type="email"
                name="email"
                id="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                onFocus={() => setShowOnVerifyRefreshKey(true)}
                required={true}
              />
              <PageFooterNewsletterSubmitButton
                data-element-id="page-footer-newsletter-submit-button"
                type="submit"
                disabled={isSubmitting || (showOnVerifyRefreshKey && !turnstileToken)}
              >
                {isSubmitting ? translate("Subscribing") : translate("Notify Me")}
              </PageFooterNewsletterSubmitButton>
              {showOnVerifyRefreshKey ? (
                <TurnstileWidget setCfToken={setCfToken} refreshKey={refreshKey} />
              ) : null}
            </form>
          </div>
        </div>
        <div className="absolute top-0 -end-10 md:-top-10">
          <img
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/YCMCbxm.webp"
            className="h-20 w-20 sm:h-32 sm:w-32"
          />
        </div>
      </div>
    </section>
  );
}

function PageFooterNewsletterEmailInput(props: ComponentProps<"input">) {
  return (
    <input
      className="w-full sm:flex-1 sm:min-w-0 placeholder:text-sm block rounded-lg bg-neutral-800 text-white px-3.5 py-2 shadow-sm border border-slate-600 placeholder:text-slate-300 focus:outline-blue-600 focus:outline-offset-0 focus:border-transparent focus:ring-0 sm:leading-6"
      {...props}
    />
  );
}

function PageFooterNewsletterSubmitButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-semibold w-full text-sm whitespace-nowrap border focus-visible:outline-offset-2 focus-visible:outline text-slate-900 border-transparent bg-slate-50 focus-visible:outline-white focus-visible:outline-2 py-2.5 sm:w-fit px-3.5 hover:bg-slate-200 active:bg-slate-300"
      {...props}
    />
  );
}
