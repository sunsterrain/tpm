import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { MFA_STATUS_CHANGED_EVENT } from "../account/MfaVerificationForm.jsx";
import {
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
} from "../account/AccountSecuritySection.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { AccountDialog } from "./AccountDialog.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
export function MfaRequiredBanner({
  requirement,
  orgID,
  workspaceName,
  fullWidth = false,
  onOpenSecurity,
}) {
  const { i18n, _ } = useLingui();
  const matches = requirement?.state === "upcoming";
  const mfaBannerDismissedKey = getMfaBannerDismissedKey({
    orgID,
    userID: requirement?.userID,
    requiredFrom: requirement?.requiredFrom,
  });
  const [isDismissed, setIsDismissed] = useState(true);
  useEffect(() => {
    setIsDismissed(
      (function (storageKey) {
        try {
          return window.localStorage.getItem(storageKey) === "1";
        } catch (error) {
          return false;
        }
      })(mfaBannerDismissedKey),
    );
  }, [mfaBannerDismissedKey]);
  const [isMfaEnabled, setIsMfaEnabled] = useState(false);
  const [isAccountDialogOpen, setIsAccountDialogOpen] = useState(false);
  useEffect(() => {
    const handleEvent = (event) => {
      if (event.detail?.enabled) {
        setIsMfaEnabled(true);
      }
    };
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, handleEvent);
    return () =>
      window.removeEventListener(MFA_STATUS_CHANGED_EVENT, handleEvent);
  }, []);
  const accountDialogNode = onOpenSecurity ? null : (
    <AccountDialog
      target={isAccountDialogOpen ? "security" : null}
      setTarget={(target) => setIsAccountDialogOpen(!!target)}
    />
  );
  if (!(matches && !isDismissed && !isMfaEnabled)) return accountDialogNode;
  const formatMfaRequirementDateResult = formatMfaRequirementDate({
    i18n,
    requiredFrom: requirement.requiredFrom,
  });
  return (
    <>
      <div
        className={
          fullWidth
            ? "sticky top-0 z-40 bg-white dark:bg-[--main-dark-color]"
            : undefined
        }
      >
        <Row
          data-element-id="mfa-required-banner"
          role="status"
          align="start"
          gap="2"
          textSize="sm"
          px="3"
          py="2"
          className={joinClassNames(
            "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
            fullWidth ? "w-full" : "rounded-lg",
          )}
        >
          <ShieldIcon aria-hidden="true" className="mt-2 h-4 w-4 shrink-0" />
          <Row minZero grow wrapItems gapX="3" gapY="1">
            <Paragraph minZero className="break-words" py="1.5">
              {workspaceName && formatMfaRequirementDateResult ? (
                <Trans
                  id="zReXaF"
                  /* {workspaceName} will require two-factor authentication from {date}. */ values={{
                    workspaceName,
                    date: formatMfaRequirementDateResult,
                  }}
                />
              ) : formatMfaRequirementDateResult ? (
                <Trans
                  id="mHYemb"
                  /* Your workspace will require two-factor authentication from {date}. */ values={{
                    date: formatMfaRequirementDateResult,
                  }}
                />
              ) : (
                <Trans
                  id="7806dL" /* Your workspace will require two-factor authentication. */
                />
              )}
            </Paragraph>
            <ThemedButton
              data-element-id="mfa-required-banner-set-up-button"
              theme="slate"
              className="!h-8 shrink-0 !rounded-lg !px-3 !text-xs"
              onClick={() => {
                if (onOpenSecurity) {
                  onOpenSecurity();
                } else {
                  setIsAccountDialogOpen(true);
                }
              }}
            >
              <Trans id="TqD3H5" /* Set up 2FA */ />
            </ThemedButton>
          </Row>
          <Button
            type="button"
            data-element-id="mfa-required-banner-dismiss-button"
            aria-label={_({
              id: "1QfxQT" /* Dismiss */,
            })}
            rounded="lg"
            layout="inlineCenter"
            box="9"
            noShrink
            className="-me-1 hover:bg-blue-100 focus-visible:outline-blue-600 dark:hover:bg-blue-500/20"
            onClick={() => {
              try {
                window.localStorage.setItem(mfaBannerDismissedKey, "1");
              } catch (error) {
                console.error(error);
              }
              setIsDismissed(true);
            }}
          >
            <CloseIcon aria-hidden="true" className="h-4 w-4" />
          </Button>
        </Row>
      </div>
      {accountDialogNode}
    </>
  );
}
