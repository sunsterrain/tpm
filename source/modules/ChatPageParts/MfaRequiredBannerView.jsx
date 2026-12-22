import { CloseIcon } from "../icons/CloseIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { MFA_STATUS_CHANGED_EVENT } from "../account/MfaVerificationForm.jsx";
import {
  getMfaBannerDismissedKey,
  formatMfaRequirementDate,
} from "../account/AccountSecuritySection.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { AccountDialogView } from "./AccountDialogView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function MfaRequiredBannerView({
  requirement,
  orgID,
  workspaceName,
  fullWidth = false,
  onOpenSecurity,
}) {
  let { i18n, _: _ } = useLingui(),
    matches = requirement?.state === "upcoming",
    mfaBannerDismissedKey = getMfaBannerDismissedKey({
      orgID,
      userID: requirement?.userID,
      requiredFrom: requirement?.requiredFrom,
    }),
    [flag, setFlag] = React.useState(true);
  React.useEffect(() => {
    setFlag(
      (function (value) {
        try {
          return window.localStorage.getItem(value) === "1";
        } catch (error) {
          return false;
        }
      })(mfaBannerDismissedKey),
    );
  }, [mfaBannerDismissedKey]);
  let [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false);
  React.useEffect(() => {
    let helper = (value) => {
      value.detail?.enabled && setFlag2(true);
    };
    window.addEventListener(MFA_STATUS_CHANGED_EVENT, helper);
    return () => window.removeEventListener(MFA_STATUS_CHANGED_EVENT, helper);
  }, []);
  let value2 = onOpenSecurity ? null : (
    <AccountDialogView
      target={flag3 ? "security" : null}
      setTarget={(value) => setFlag3(!!value)}
    />
  );
  if (!(matches && !flag && !flag2)) return value2;
  let formatMfaRequirementDateResult = formatMfaRequirementDate({
    i18n,
    requiredFrom: requirement.requiredFrom,
  });
  return (
    <ReactJsxRuntime.Fragment>
      <div
        className={
          fullWidth
            ? "sticky top-0 z-40 bg-white dark:bg-[--main-dark-color]"
            : undefined
        }
      >
        <Stack
          data-element-id="mfa-required-banner"
          role="status"
          layout="row"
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
          <Stack
            layout="row"
            minZero
            grow
            wrapItems
            align="center"
            gapX="3"
            gapY="1"
          >
            <Text as="p" minZero className="break-words" py="1.5">
              {workspaceName && formatMfaRequirementDateResult ? (
                <Trans
                  id="zReXaF"
                  values={{
                    workspaceName,
                    date: formatMfaRequirementDateResult,
                  }}
                />
              ) : formatMfaRequirementDateResult ? (
                <Trans
                  id="mHYemb"
                  values={{
                    date: formatMfaRequirementDateResult,
                  }}
                />
              ) : (
                <Trans id="7806dL" />
              )}
            </Text>
            <ThemedButton
              data-element-id="mfa-required-banner-set-up-button"
              theme="slate"
              className="!h-8 shrink-0 !rounded-lg !px-3 !text-xs"
              onClick={() => {
                onOpenSecurity ? onOpenSecurity() : setFlag3(true);
              }}
            >
              <Trans id="TqD3H5" />
            </ThemedButton>
          </Stack>
          <Button
            type="button"
            data-element-id="mfa-required-banner-dismiss-button"
            aria-label={_({
              id: "1QfxQT",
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
              setFlag(true);
            }}
          >
            <CloseIcon aria-hidden="true" className="h-4 w-4" />
          </Button>
        </Stack>
      </div>
      {value2}
    </ReactJsxRuntime.Fragment>
  );
}
