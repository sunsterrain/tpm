import { MfaBannerFrame } from "./MfaRequiredBannerElements.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ShieldIcon } from "../../shared/icons/ShieldIcon.tsx";
import { MFA_STATUS_CHANGED_EVENT } from "./MfaVerificationForm.tsx";
import {
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
} from "../account/AccountSecuritySection.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { AccountDialog } from "../account/AccountDialog.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { BlueNoticeRow } from "../../shared/ui/layout/BlueNoticeRow.tsx";
import {
  MfaRequiredBannerDismissButton,
  WillRequireTwoFRow,
} from "./MfaRequiredBannerElements.tsx";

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
  const { i18n, _ } = useLingui();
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
          fullWidth={fullWidth}
          rounded={fullWidth ? undefined : "lg"}
          className="text-blue-700 dark:text-blue-400"
        >
          <ShieldIcon aria-hidden="true" size="4" noShrink mt="2" />
          <WillRequireTwoFRow>
            <Paragraph minZero breakWords py="1.5">
              {workspaceName && formattedMfaRequirementDate ? (
                <Trans
                  id="zReXaF"
                  /* {workspaceName} will require two-factor authentication from {date}. */ values={{
                    workspaceName,
                    date: formattedMfaRequirementDate,
                  }}
                />
              ) : formattedMfaRequirementDate ? (
                <Trans
                  id="mHYemb"
                  /* Your workspace will require two-factor authentication from {date}. */ values={{
                    date: formattedMfaRequirementDate,
                  }}
                />
              ) : (
                <Trans id="7806dL" /* Your workspace will require two-factor authentication. */ />
              )}
            </Paragraph>
            <ThemedButton
              data-element-id="mfa-required-banner-set-up-button"
              theme="slate"
              text="xs"
              height="8"
              corners="lg"
              px="3"
              noShrink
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
          </WillRequireTwoFRow>
          <MfaRequiredBannerDismissButton
            type="button"
            data-element-id="mfa-required-banner-dismiss-button"
            aria-label={_({
              id: "1QfxQT" /* Dismiss */,
            })}
            onClick={() => {
              try {
                window.localStorage.setItem(mfaBannerDismissedKey, "1");
              } catch (error) {
                console.error(error);
              }
              setIsDismissed(true);
            }}
          >
            <CloseIcon aria-hidden="true" size="4" />
          </MfaRequiredBannerDismissButton>
        </BlueNoticeRow>
      </MfaBannerFrame>
      {accountDialog}
    </>
  );
}
