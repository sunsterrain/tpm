import { type ComponentProps, useEffect, useState } from "react";

import { Button } from "../../shared/ui/Button.tsx";

import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { MFA_STATUS_CHANGED_EVENT } from "./MfaVerificationForm.tsx";
import {
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
} from "../account/AccountSecuritySection.tsx";
import { useLingui, Trans } from "@lingui/react";
import { AccountDialog } from "../account/AccountDialog.tsx";

import { BlueNoticeRow } from "../../shared/ui/layout/BlueNoticeRow.tsx";

function isBannerDismissed(storageKey: string) {
  try {
    return window.localStorage.getItem(storageKey) === "1";
  } catch (error) {
    return false;
  }
}

interface MfaRequiredBannerProps {
  requirement: any;
  orgID: boolean;
  workspaceName: string;
  fullWidth?: boolean;
  onOpenSecurity: ((...args: any[]) => void) | null | undefined;
}

export function MfaRequiredBanner({
  requirement,
  orgID,
  workspaceName,
  fullWidth = false,
  onOpenSecurity,
}: MfaRequiredBannerProps) {
  const { i18n, _: translate } = useLingui();
  const isMfaUpcoming = requirement?.state === "upcoming";
  const mfaBannerDismissedKey = getMfaBannerDismissedKey({
    orgID,
    userID: requirement?.userID,
    requiredFrom: requirement?.requiredFrom,
  });
  const [isDismissed, setIsDismissed] = useState(true);
  useEffect(() => {
    setIsDismissed(isBannerDismissed(mfaBannerDismissedKey));
  }, [mfaBannerDismissedKey]);
  const [isMfaEnabled, setIsMfaEnabled] = useState(false);
  const [isAccountDialogOpen, setIsAccountDialogOpen] = useState(false);
  useEffect(() => {
    const handleMfaStatusChange = (event: any) => {
      if (event.detail?.enabled) {
        setIsMfaEnabled(true);
      }
    };
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, handleMfaStatusChange);
    return () => window.removeEventListener(MFA_STATUS_CHANGED_EVENT, handleMfaStatusChange);
  }, []);
  const accountDialog = onOpenSecurity ? null : (
    <AccountDialog
      target={isAccountDialogOpen ? "security" : null}
      setTarget={(target) => setIsAccountDialogOpen(!!target)}
    />
  );
  if (!(isMfaUpcoming && !isDismissed && !isMfaEnabled)) return accountDialog;
  const formattedMfaRequirementDate = formatMfaRequirementDate({
    i18n,
    requiredFrom: requirement.requiredFrom,
  });
  return (
    <>
      <MfaBannerFrame fullWidth={fullWidth}>
        <BlueNoticeRow
          data-element-id="mfa-required-banner"
          role="status"
          className={`text-blue-700 dark:text-blue-400 ${fullWidth ? "w-full" : ""} ${fullWidth ? "" : "rounded-lg"}`}
        >
          <ShieldIcon aria-hidden="true" className="w-4 h-4 shrink-0 mt-2" />
          <div className="flex items-center min-w-0 flex-1 flex-wrap gap-x-3 gap-y-1">
            <p className="min-w-0 break-words py-1.5">
              {workspaceName && formattedMfaRequirementDate ? (
                <Trans
                  id="{workspaceName} will require two-factor authentication from {date}."
                  values={{
                    workspaceName,
                    date: formattedMfaRequirementDate,
                  }}
                />
              ) : formattedMfaRequirementDate ? (
                <Trans
                  id="Your workspace will require two-factor authentication from {date}."
                  values={{
                    date: formattedMfaRequirementDate,
                  }}
                />
              ) : (
                <Trans id="Your workspace will require two-factor authentication." />
              )}
            </p>
            <ThemedButton
              data-element-id="mfa-required-banner-set-up-button"
              theme="slate"
              className="!text-xs !h-8 !rounded-lg !px-3 shrink-0"
              onClick={() => {
                if (onOpenSecurity) {
                  onOpenSecurity();
                } else {
                  setIsAccountDialogOpen(true);
                }
              }}
            >
              <Trans id="Set up 2FA" />
            </ThemedButton>
          </div>
          <Button
            className="rounded-lg inline-flex items-center justify-center h-9 w-9 shrink-0 focus-visible:outline-blue-600 -me-1 hover:bg-blue-100 dark:hover:bg-blue-500/20"
            type="button"
            data-element-id="mfa-required-banner-dismiss-button"
            aria-label={translate("Dismiss")}
            onClick={() => {
              try {
                window.localStorage.setItem(mfaBannerDismissedKey, "1");
              } catch (error) {
                console.error(error);
              }
              setIsDismissed(true);
            }}
          >
            <CloseIcon aria-hidden="true" className="w-4 h-4" />
          </Button>
        </BlueNoticeRow>
      </MfaBannerFrame>
      {accountDialog}
    </>
  );
}

function MfaBannerFrame({
  fullWidth,
  ...props
}: Omit<ComponentProps<"div">, "fullWidth"> & { fullWidth: boolean }) {
  return (
    <div
      className={fullWidth ? "sticky top-0 z-40 bg-white dark:bg-[--main-dark-color]" : undefined}
      {...props}
    />
  );
}
