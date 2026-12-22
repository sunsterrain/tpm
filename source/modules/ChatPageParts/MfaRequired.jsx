import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import {
  MfaProofCancelButtonView,
  MfaProofForm,
} from "../account/MfaProofForm.jsx";
import {
  MfaRecoveryCodesPanel,
  MfaRecoveryCodesSetupPanel,
} from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaMethodChooser } from "../account/MfaMethodChooser.jsx";
import { AppDialog } from "../Dialog.jsx";
import { MUTED_TEXT_CLASS } from "../ui/AccountFormStyles.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  handlePathBody,
  isPasskeySupported,
  MfaVerificationForm__,
  getMfaErrorMessage,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "../account/MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import { useEffect, useState } from "react";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false,
}) {
  const { _: _10 } = useLingui();
  const matches = requirement?.state === "verify_required";
  const [state, setState] = useState(matches ? "verify" : "intro");
  const [codes, setCodes] = useState(null);
  const [entryName, setEntryName] = useState(null);
  const [flag, setFlag] = useState(false);
  const [error, setError] = useState(null);
  const [remainingCodes, setState2] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const [isDisabled2, setIsDisabled2] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [_, value] = useState(null);
  const [json, setState3] = useState(null);
  const [flag2, setFlag2] = useState(false);
  const [flag3, setFlag3] = useState(false);
  useEffect(() => {
    setIsOpen(true);
  }, []);
  const updateFlag = async () => {
    setFlag2(false);
    const { ok, json } = await handlePathBody({
      path: "",
      method: "GET",
    });
    if (ok) {
      setState3(json);
    } else {
      setFlag2(true);
    }
  };
  useMountEffect(() => {
    setFlag3(isPasskeySupported());
    updateFlag();
  });
  const isMissing = !!json?.totp;
  const canUsePasskey =
    flag3 && (flag2 || MfaVerificationForm__(json).length > 0);
  const isMissing2 =
    !!json &&
    !isMissing &&
    (json.passkeys?.items || []).length > 0 &&
    !canUsePasskey;
  const isMissing3 = flag3 && !!json?.passkeys?.canAddHere;
  const isMissing4 = !!json || flag2;
  const callback2 = ({ codes, name }) => {
    if (codes) {
      setEntryName(name);
      setCodes(codes);
      setState("codes");
    } else handleThemedButtonClick();
  };
  const handleThemedButtonClick = () => {
    setIsDisabled(true);
    window.location.reload();
  };
  const handleClick = async () => {
    if (
      !logoutClearsLocalData ||
      window.confirm(
        _10({
          id: "R446Bm" /* Logging out clears all local data on this device, including chats and drafts that haven't... */,
        }),
      )
    ) {
      setIsDisabled2(true);
      await onLogout();
    }
  };
  const handleSubmit = async (body) => {
    setFlag(true);
    setError(null);
    const { ok, json } = await handlePathBody({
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
      setFlag(false);
      return;
    }
    if (typeof json.recoveryCodesRemaining == "number") {
      setFlag(false);
      setState2(json.recoveryCodesRemaining);
      setState("codesLeft");
      return;
    }
    handleThemedButtonClick();
  };
  const workspaceLabel = workspaceName || "TypingMind";
  const value4 =
    _ ||
    (canUsePasskey ? "passkey" : isMissing || flag2 ? "totp" : "recovery_code");
  const message = workspaceName ? (
    <Trans
      id="3hDrj-"
      /* {workspaceName} requires two-factor authentication */ values={{
        workspaceName,
      }}
    />
  ) : (
    <Trans
      id="z5n1Xp" /* Your workspace requires two-factor authentication */
    />
  );
  const textLinkButtonNode = (
    <TextLinkButton
      type="button"
      data-element-id="mfa-required-log-out-button"
      className="-my-2.5 py-2.5"
      disabled={isDisabled2}
      onClick={handleClick}
    >
      {isDisabled2 ? <LoadingSpinner /> : null}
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
        wide={true}
        open={isOpen}
        setOpen={() => {}}
        showCloseButton={false}
      >
        {state === "intro" ? (
          <div data-element-id="mfa-required-intro-panel">
            <ShieldIcon
              aria-hidden="true"
              className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"
            />
            <DialogTitle
              as="h2"
              className="break-words text-xl font-semibold text-slate-900 dark:text-white"
            >
              {message}
            </DialogTitle>
            <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              {isMissing3 ? (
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
              className="mt-5 w-full"
              disabled={!isMissing4}
              onClick={() => setState(isMissing3 ? "choose" : "setup")}
            >
              <Trans id="TqD3H5" /* Set up 2FA */ />
            </ThemedButton>
            <Row mt="4" justify="end" align="none">
              {textLinkButtonNode}
            </Row>
          </div>
        ) : null}
        {state === "choose" ? (
          <MfaMethodChooser
            inDialog={true}
            passkeyDomain={json?.passkeys?.domainHere}
            cancelLabel={_10({
              id: "iH8pgl" /* Back */,
            })}
            onCancel={() => setState("intro")}
            onChoose={(event) =>
              setState(event === "passkey" ? "firstPasskey" : "setup")
            }
          />
        ) : null}
        {state === "setup" ? (
          <MfaRecoveryCodesSetupPanel
            inDialog={true}
            onCancel={() => setState("intro")}
            onConfirmed={({ recoveryCodes, entryName }) =>
              callback2({
                codes: recoveryCodes,
                name: entryName,
              })
            }
          />
        ) : null}
        {state === "firstPasskey" ? (
          <MfaProofForm
            inDialog={true}
            isFirstFactor={true}
            domain={json?.passkeys?.domainHere}
            needsCode={false}
            onCancel={() => setState("intro")}
            onAdded={({ recoveryCodes }) =>
              callback2({
                codes: recoveryCodes,
                name: null,
              })
            }
          />
        ) : null}
        {state === "codes" && codes ? (
          <MfaRecoveryCodesPanel
            inDialog={true}
            codes={codes}
            entryName={entryName}
            onDone={handleThemedButtonClick}
          />
        ) : null}
        {state === "verify" ? (
          <div data-element-id="mfa-required-verify-panel">
            <ShieldIcon
              aria-hidden="true"
              className="mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"
            />
            <DialogTitle
              as="h2"
              className="break-words text-xl font-semibold text-slate-900 dark:text-white"
            >
              {message}
            </DialogTitle>
            <Paragraph
              mb="4"
              mt="1"
              className={joinClassNames(MUTED_TEXT_CLASS)}
            >
              {isMissing4 ? (
                value4 === "passkey" ? (
                  <Trans id="hxKpuw" /* Use your passkey to continue. */ />
                ) : value4 === "recovery_code" ? (
                  <Trans
                    id="Cdqn2p" /* Enter one of your recovery codes to continue. */
                  />
                ) : (
                  <Trans
                    id="rgS32K" /* Enter the 6-digit code from your authenticator app to continue. */
                  />
                )
              ) : null}
            </Paragraph>
            {isMissing4 ? (
              <MfaProofCancelButtonView
                data-element-id="mfa-required-verify-form"
                submitLabel={_10({
                  id: "xGVfLh" /* Continue */,
                })}
                showHelp={false}
                hasAuthenticator={isMissing || flag2}
                canUsePasskey={canUsePasskey}
                onMethodChange={value}
                fullWidthSubmit={true}
                onSubmit={handleSubmit}
                loading={flag || isDisabled}
                error={error}
              />
            ) : (
              <CenteredRow
                role="status"
                aria-label={_10({
                  id: "yQE2r9" /* Loading */,
                })}
                className="min-h-[8rem]"
              >
                <LoadingSpinner />
              </CenteredRow>
            )}
            {isMissing2 ? (
              <Paragraph
                data-element-id="mfa-required-passkey-elsewhere-note"
                mt="4"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {flag3 ? (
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
            {isMissing4 && value4 === "recovery_code" ? (
              <MutedText
                as="p"
                className="mt-4 border-t border-slate-200 pt-4 dark:border-white/10"
              >
                <Trans
                  id="BQbOTn"
                  /* If you've lost your recovery codes too, ask an admin of {workspaceLabel} to reset your 2FA... */ values={{
                    workspaceLabel,
                  }}
                />
              </MutedText>
            ) : null}
            <Row mt="4" justify="end" align="none">
              {textLinkButtonNode}
            </Row>
          </div>
        ) : null}
        {state === "codesLeft" ? (
          <div data-element-id="mfa-required-codes-left-panel">
            <DialogTitle
              as="h2"
              className="text-xl font-semibold text-slate-900 dark:text-white"
            >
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
            </DialogTitle>
            {remainingCodes <= LOW_RECOVERY_CODES_THRESHOLD ? (
              <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <Trans
                  id="OFrY7i" /* Get new codes in Account, under Security, so that you always have a way to log in. */
                />
              </Paragraph>
            ) : null}
            <ThemedButton
              data-element-id="mfa-required-continue-button"
              className="mt-5 w-full"
              disabled={isDisabled}
              onClick={handleThemedButtonClick}
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" /* Continue */ />
            </ThemedButton>
          </div>
        ) : null}
      </AppDialog>
    </div>
  );
}
