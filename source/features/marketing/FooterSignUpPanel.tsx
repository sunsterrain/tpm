import { Box } from "../../shared/ui/Box.tsx";
import {
  FooterCallToAction,
  ResponsiveGridSection,
  MarketingFooterHeading,
  PageFooterNewsletterEmailInput,
  PageFooterNewsletterSubmitButton,
  FooterDecoration,
} from "./MarketingFooterElements.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { TurnstileWidget } from "../authentication/TurnstileWidget.tsx";
import type { Dispatch, MouseEvent, SetStateAction, SubmitEvent } from "react";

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
  const { _ } = useLingui();
  return (
    <FooterCallToAction as="section">
      <ResponsiveGridSection>
        <ResponsiveGrid
          columns={{
            base: 1,
            md: 5,
          }}
          gap={6}
          position="relative"
          layer="10"
        >
          <Box space="5" spanColsMd="3">
            <MarketingFooterHeading>
              <Trans
                id="1q5uLv"
                /* Set up your own <0> AI workspace now</0> */ components={{
                  0: <Text inlineBlock />,
                }}
              />
            </MarketingFooterHeading>
            <CenteredRow justifyMd="start" gap="2">
              <ThemedButton
                data-element-id="page-footer-buy-license-button"
                onClick={() => {
                  rememberPageLocale();
                  handleBuyLicenseKey?.();
                }}
                group
                fitWidth
              >
                <Trans id="Wc4YZZ" /* Get a lifetime license */ />
              </ThemedButton>
              {handleTryForFree ? (
                <ThemedButton
                  data-element-id="page-footer-try-free-button"
                  onClick={handleTryForFree}
                  group
                  fitWidth
                  theme="white"
                >
                  <Trans id="XjMylT" /* Try for free */ />
                </ThemedButton>
              ) : null}
            </CenteredRow>
          </Box>
          <Column spanColsMd="2" gap="2" gapLg="4">
            <Paragraph layout="start" scale="sm" className="text-slate-200">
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
              <PageFooterNewsletterEmailInput
                data-element-id="page-footer-newsletter-email-input"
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
              <PageFooterNewsletterSubmitButton
                data-element-id="page-footer-newsletter-submit-button"
                type="submit"
                disabled={isSubmitting || (showOnVerifyRefreshKey && !turnstileToken)}
              >
                {isSubmitting
                  ? _({
                      id: "GDNcGc" /* Subscribing */,
                    })
                  : _({
                      id: "qmm0gd" /* Notify Me */,
                    })}
              </PageFooterNewsletterSubmitButton>
              {showOnVerifyRefreshKey ? (
                <TurnstileWidget setCfToken={setCfToken} refreshKey={refreshKey} />
              ) : null}
            </WrappingRow>
          </Column>
        </ResponsiveGrid>
        <FooterDecoration>
          <Box
            as="img"
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/YCMCbxm.webp"
            h="20"
            w="20"
            hSm="32"
            wSm="32"
          />
        </FooterDecoration>
      </ResponsiveGridSection>
    </FooterCallToAction>
  );
}
