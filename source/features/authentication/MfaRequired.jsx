import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { MfaProofFields } from "../account/MfaProofFields.jsx";
import { MfaProofForm } from "./MfaProofForm.jsx";
import {
  MfaRecoveryCodesPanel,
  MfaRecoveryCodesSetupPanel,
} from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaMethodChooser } from "./MfaMethodChooser.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { MUTED_TEXT_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { requestMfaEndpoint } from "./requestMfaEndpoint.js";
import {
  isPasskeySupported,
  getMfaErrorMessage,
  LOW_RECOVERY_CODES_THRESHOLD,
  getUsablePasskeys,
} from "./MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { DialogTitleText } from "../../shared/ui/DialogTitleText.jsx";
import { MfaShieldIcon } from "./ui/MfaShieldIcon.jsx";
import { WrappingDialogTitle } from "./ui/WrappingDialogTitle.jsx";
import { TransMutedText } from "./MfaRequiredElements.jsx";

export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false,
}) {
  const { _: translate } = useLingui();
  const mustVerify = requirement?.state === "verify_required";
  const [step, setStep] = useState(mustVerify ? "verify" : "intro");
  const [codes, setCodes] = useState(null);
  const [entryName, setEntryName] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState(null);
  const [remainingCodes, setRemainingCodes] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [json, setJson] = useState(null);
  const [hasAuthenticator, setHasAuthenticator] = useState(false);
  const [passkeysSupported, setPasskeysSupported] = useState(false);
  useEffect(() => {
    setIsOpen(true);
  }, []);
  const loadMfaStatus = async () => {
    setHasAuthenticator(false);
    const { ok, json } = await requestMfaEndpoint({
      path: "",
      method: "GET",
    });
    if (ok) {
      setJson(json);
    } else {
      setHasAuthenticator(true);
    }
  };
  useMountEffect(() => {
    setPasskeysSupported(isPasskeySupported());
    loadMfaStatus();
  });
  const hasTotp = !!json?.totp;
  const canUsePasskey =
    passkeysSupported && (hasAuthenticator || getUsablePasskeys(json).length > 0);
  const passkeyIsOnAnotherDevice =
    !!json && !hasTotp && (json.passkeys?.items || []).length > 0 && !canUsePasskey;
  const canAddPasskeyHere = passkeysSupported && !!json?.passkeys?.canAddHere;
  const hasLoadedStatus = !!json || hasAuthenticator;
  const showRecoveryCodes = ({ codes, name }) => {
    if (codes) {
      setEntryName(name);
      setCodes(codes);
      setStep("codes");
    } else reloadPage();
  };
  const reloadPage = () => {
    setIsBusy(true);
    window.location.reload();
  };
  const signOut = async () => {
    if (
      !logoutClearsLocalData ||
      window.confirm(
        translate({
          id: "R446Bm" /* Logging out clears all local data on this device, including chats and drafts that haven't... */,
        }),
      )
    ) {
      setIsSigningOut(true);
      await onLogout();
    }
  };
  const handleSubmit = async (body) => {
    setIsVerifying(true);
    setError(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/verify",
      body,
    });
    if (!ok) {
      setError(
        getMfaErrorMessage({
          json,
          method: body.method,
        }),
      );
      setIsVerifying(false);
      return;
    }
    if (typeof json.recoveryCodesRemaining == "number") {
      setIsVerifying(false);
      setRemainingCodes(json.recoveryCodesRemaining);
      setStep("codesLeft");
      return;
    }
    reloadPage();
  };
  const workspaceLabel = workspaceName || "TypingMind";
  const method =
    selectedMethod ||
    (canUsePasskey ? "passkey" : hasTotp || hasAuthenticator ? "totp" : "recovery_code");
  const message = workspaceName ? (
    <Trans
      id="3hDrj-"
      /* {workspaceName} requires two-factor authentication */ values={{
        workspaceName,
      }}
    />
  ) : (
    <Trans id="z5n1Xp" /* Your workspace requires two-factor authentication */ />
  );
  const textLinkButtonNode = (
    <TextLinkButton
      type="button"
      data-element-id="mfa-required-log-out-button"
      className="-my-2.5 py-2.5"
      disabled={isSigningOut}
      onClick={signOut}
    >
      {isSigningOut ? <LoadingSpinner /> : null}
      <Trans id="FgAxTj" /* Log out */ />
    </TextLinkButton>
  );
  return (
    <div
      data-element-id="mfa-required-screen"
      className="min-h-[100svh] bg-slate-50 dark:bg-slate-950"
    >
      <AppDialog
        data-element-id="mfa-required-dialog"
        size="lg"
        open={isOpen}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {step === "intro" ? (
          <div data-element-id="mfa-required-intro-panel">
            <MfaShieldIcon aria-hidden="true" />
            <WrappingDialogTitle as="h2">{message}</WrappingDialogTitle>
            <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              {canAddPasskeyHere ? (
                <Trans
                  id="uiB1qy"
                  /* Set it up to keep using {workspaceLabel}. Use a passkey or an authenticator app. It takes... */ values={{
                    workspaceLabel,
                  }}
                />
              ) : (
                <Trans
                  id="H8qvcU"
                  /* Set it up to keep using {workspaceLabel}. With an authenticator app, it takes about 2 minu... */ values={{
                    workspaceLabel,
                  }}
                />
              )}
            </Paragraph>
            <ThemedButton
              data-element-id="mfa-required-set-up-button"
              fullWidth
              mt="5"
              disabled={!hasLoadedStatus}
              onClick={() => setStep(canAddPasskeyHere ? "choose" : "setup")}
            >
              <Trans id="TqD3H5" /* Set up 2FA */ />
            </ThemedButton>
            <Row mt="4" justify="end" align="none">
              {textLinkButtonNode}
            </Row>
          </div>
        ) : null}
        {step === "choose" ? (
          <MfaMethodChooser
            inDialog={true}
            passkeyDomain={json?.passkeys?.domainHere}
            cancelLabel={translate({
              id: "iH8pgl" /* Back */,
            })}
            onCancel={() => setStep("intro")}
            onChoose={(event) => setStep(event === "passkey" ? "firstPasskey" : "setup")}
          />
        ) : null}
        {step === "setup" ? (
          <MfaRecoveryCodesSetupPanel
            inDialog={true}
            onCancel={() => setStep("intro")}
            onConfirmed={({ recoveryCodes, entryName }) =>
              showRecoveryCodes({
                codes: recoveryCodes,
                name: entryName,
              })
            }
          />
        ) : null}
        {step === "firstPasskey" ? (
          <MfaProofForm
            inDialog={true}
            isFirstFactor={true}
            domain={json?.passkeys?.domainHere}
            needsCode={false}
            onCancel={() => setStep("intro")}
            onAdded={({ recoveryCodes }) =>
              showRecoveryCodes({
                codes: recoveryCodes,
                name: null,
              })
            }
          />
        ) : null}
        {step === "codes" && codes ? (
          <MfaRecoveryCodesPanel
            inDialog={true}
            codes={codes}
            entryName={entryName}
            onDone={reloadPage}
          />
        ) : null}
        {step === "verify" ? (
          <div data-element-id="mfa-required-verify-panel">
            <MfaShieldIcon aria-hidden="true" />
            <WrappingDialogTitle as="h2">{message}</WrappingDialogTitle>
            <Paragraph mb="4" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              {hasLoadedStatus ? (
                method === "passkey" ? (
                  <Trans id="hxKpuw" /* Use your passkey to continue. */ />
                ) : method === "recovery_code" ? (
                  <Trans id="Cdqn2p" /* Enter one of your recovery codes to continue. */ />
                ) : (
                  <Trans
                    id="rgS32K" /* Enter the 6-digit code from your authenticator app to continue. */
                  />
                )
              ) : null}
            </Paragraph>
            {hasLoadedStatus ? (
              <MfaProofFields
                data-element-id="mfa-required-verify-form"
                submitLabel={translate({
                  id: "xGVfLh" /* Continue */,
                })}
                showHelp={false}
                hasAuthenticator={hasTotp || hasAuthenticator}
                canUsePasskey={canUsePasskey}
                onMethodChange={setSelectedMethod}
                fullWidthSubmit={true}
                onSubmit={handleSubmit}
                loading={isVerifying || isBusy}
                error={error}
              />
            ) : (
              <CenteredRow
                role="status"
                aria-label={translate({
                  id: "yQE2r9" /* Loading */,
                })}
                className="min-h-[8rem]"
              >
                <LoadingSpinner />
              </CenteredRow>
            )}
            {passkeyIsOnAnotherDevice ? (
              <Paragraph
                data-element-id="mfa-required-passkey-elsewhere-note"
                mt="4"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {passkeysSupported ? (
                  <Trans
                    id="UwgguB"
                    /* Your passkey doesn't work here. Open {workspaceLabel} at the web address where you added i... */ values={{
                      workspaceLabel,
                    }}
                  />
                ) : (
                  <Trans
                    id="60xVyt"
                    /* Passkeys don't work in this browser or app. Open {workspaceLabel} in Chrome, Safari, Edge... */ values={{
                      workspaceLabel,
                    }}
                  />
                )}
              </Paragraph>
            ) : null}
            {hasLoadedStatus && method === "recovery_code" ? (
              <TransMutedText as="p">
                <Trans
                  id="BQbOTn"
                  /* If you've lost your recovery codes too, ask an admin of {workspaceLabel} to reset your 2FA... */ values={{
                    workspaceLabel,
                  }}
                />
              </TransMutedText>
            ) : null}
            <Row mt="4" justify="end" align="none">
              {textLinkButtonNode}
            </Row>
          </div>
        ) : null}
        {step === "codesLeft" ? (
          <div data-element-id="mfa-required-codes-left-panel">
            <DialogTitleText as="h2" tone="strong" scale="xl" weight="semibold">
              {remainingCodes === 0 ? (
                <Trans id="DKqNKj" /* You have no recovery codes left */ />
              ) : remainingCodes === 1 ? (
                <Trans id="B39-9u" /* You have 1 recovery code left */ />
              ) : (
                <Trans
                  id="WEtkTA"
                  /* You have {remainingCodes} recovery codes left */ values={{
                    remainingCodes,
                  }}
                />
              )}
            </DialogTitleText>
            {remainingCodes <= LOW_RECOVERY_CODES_THRESHOLD ? (
              <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <Trans
                  id="OFrY7i" /* Get new codes in Account, under Security, so that you always have a way to log in. */
                />
              </Paragraph>
            ) : null}
            <ThemedButton
              data-element-id="mfa-required-continue-button"
              fullWidth
              mt="5"
              disabled={isBusy}
              onClick={reloadPage}
            >
              {isBusy ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" /* Continue */ />
            </ThemedButton>
          </div>
        ) : null}
      </AppDialog>
    </div>
  );
}
