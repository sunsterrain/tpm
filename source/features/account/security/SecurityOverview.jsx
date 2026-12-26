import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
  DANGER_LINK_CLASS,
} from "../../../shared/ui/AccountFormStyles.ts";
import { MutedText } from "../../../shared/ui/MutedText.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../../shared/ui/WrappingRow.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { InlineWarningIcon } from "../../../shared/ui/icons/InlineWarningIcon.jsx";
import {
  AccountSecurityLoadingSection,
  SecurityMethodList,
} from "../AccountSecuritySectionContentElements.jsx";
import { useLingui } from "@lingui/react";
import { EnabledBadge } from "./EnabledBadge.jsx";

function SecurityOverviewContent({
  errorMessage,
  onRetry,
  isLoaded,
  isMfaAvailable,
  isMfaEnabled,
  authenticator,
  passkeys,
  recoveryCodes,
  canAddPasskeyHere,
  isMfaSatisfied,
  onTurnOff,
  setupDisabled,
  onSetUp,
  translate,
}) {
  if (errorMessage)
    return (
      <Stack
        role="alert"
        layout="row"
        align="start"
        gap="2"
        className={joinClassNames(ERROR_NOTICE_CLASS)}
      >
        <InlineWarningIcon />
        <Stack minZero grow>
          <div>{errorMessage}</div>
          <ThemedButton
            data-element-id="user-security-retry-button"
            mt="2"
            size="compact"
            theme="light-slate"
            onClick={onRetry}
          >
            <Trans id="KDw4GX" /* Try again */ />
          </ThemedButton>
        </Stack>
      </Stack>
    );
  if (isLoaded && !isMfaAvailable)
    return (
      <MutedText as="p" data-element-id="account-security-unavailable-note">
        <Trans id="2qu9VX" /* Two-factor authentication isn't available in this workspace. */ />
      </MutedText>
    );
  if (isLoaded)
    return (
      <div>
        <WrappingRow align="center" gapX="3" gapY="2">
          <Heading
            level={4}
            data-step-heading={true}
            tabIndex={-1}
            scale="base"
            className={joinClassNames("outline-none", FIELD_LABEL_CLASS)}
          >
            <Trans id="EIU345" /* Two-factor authentication */ />
          </Heading>
          <EnabledBadge enabled={isMfaEnabled} />
        </WrappingRow>
        {isMfaEnabled ? (
          <SecurityMethodList>
            {authenticator}
            {passkeys}
            {recoveryCodes}
          </SecurityMethodList>
        ) : (
          <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
            {canAddPasskeyHere ? (
              <Trans
                id="Wk2T67" /* Add a second step when you log in: a passkey or a code from an authenticator app. */
              />
            ) : (
              <Trans
                id="ZyEPYY" /* Add a second step when you log in: a code from an authenticator app. */
              />
            )}
          </Paragraph>
        )}
        <WrappingRow
          align="center"
          gap="3"
          className={joinClassNames(
            isMfaEnabled ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10" : "mt-4",
          )}
        >
          {isMfaEnabled && isMfaSatisfied ? (
            <MutedText as="p" data-element-id="user-security-required-note">
              <Trans id="t-edqY" /* Your workspace requires 2FA, so it can't be turned off. */ />
            </MutedText>
          ) : isMfaEnabled ? (
            <button
              type="button"
              data-element-id="user-security-turn-off-button"
              className={joinClassNames(DANGER_LINK_CLASS, "-my-2.5 py-2.5")}
              onClick={onTurnOff}
            >
              <Trans id="hY1AcQ" /* Turn off 2FA */ />
            </button>
          ) : (
            <ThemedButton
              data-element-id="user-security-set-up-button"
              disabled={setupDisabled}
              onClick={onSetUp}
            >
              <Trans id="TqD3H5" /* Set up 2FA */ />
            </ThemedButton>
          )}
        </WrappingRow>
      </div>
    );
  return (
    <AccountSecurityLoadingSection
      data-element-id="account-security-loading"
      role="status"
      aria-label={translate({
        id: "GMRbKz" /* Loading security settings */,
      })}
    >
      <LoadingSpinner />
    </AccountSecurityLoadingSection>
  );
}

/** Whether two-factor authentication is on, and the methods in use. */
export function SecurityOverview({
  isLoaded,
  isFinishingRequest,
  errorMessage,
  isMfaAvailable,
  isMfaEnabled,
  isMfaSatisfied,
  canAddPasskeyHere,
  setupDisabled,
  authenticator,
  passkeys,
  recoveryCodes,
  onRetry,
  onSetUp,
  onTurnOff,
}) {
  const { _: translate } = useLingui();
  return (
    <div data-element-id="user-security-overview-panel">
      {isFinishingRequest ? (
        <Paragraph
          data-element-id="account-security-pending-note"
          role="status"
          layout="row"
          gap="2"
          mb="3"
          className={joinClassNames(MUTED_TEXT_CLASS)}
        >
          <LoadingSpinner />
          <Trans id="PbR51_" /* Finishing your last request… */ />
        </Paragraph>
      ) : null}
      <SecurityOverviewContent
        errorMessage={errorMessage}
        onRetry={onRetry}
        isLoaded={isLoaded}
        isMfaAvailable={isMfaAvailable}
        isMfaEnabled={isMfaEnabled}
        authenticator={authenticator}
        passkeys={passkeys}
        recoveryCodes={recoveryCodes}
        canAddPasskeyHere={canAddPasskeyHere}
        isMfaSatisfied={isMfaSatisfied}
        onTurnOff={onTurnOff}
        setupDisabled={setupDisabled}
        onSetUp={onSetUp}
        translate={translate}
      />
    </div>
  );
}
