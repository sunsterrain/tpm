import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "../ChatPage.jsx";
import { MfaProofCancelButtonView } from "../account/MfaProofForm.jsx";
import { MfaRecoveryCodesPanel } from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../account/MfaProofForm.jsx";
import { MfaRecoveryCodesSetupPanel } from "../account/MfaRecoveryCodesPanel.jsx";
import { MfaMethodChooser } from "../account/MfaMethodChooser.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  LINK_BUTTON_CLASS,
  MUTED_TEXT_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  handlePathBody,
  isPasskeySupported,
  MfaVerificationForm__,
  getMfaErrorMessage,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "../account/MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { DialogTitle } from "@headlessui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false,
}) {
  let { _: _10 } = useLingui(),
    matches = requirement?.state === "verify_required",
    [state, setState] = React.useState(matches ? "verify" : "intro"),
    [codes, setCodes] = React.useState(null),
    [entryName, setEntryName] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [error, setError] = React.useState(null),
    [state2, setState2] = React.useState(null),
    [isDisabled, setIsDisabled] = React.useState(false),
    [isDisabled2, setIsDisabled2] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false),
    [_, value] = React.useState(null),
    [state3, setState3] = React.useState(null),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false);
  React.useEffect(() => {
    setIsOpen(true);
  }, []);
  let callback = async () => {
    setFlag2(false);
    let { ok: ok, json } = await handlePathBody({
      path: "",
      method: "GET",
    });
    ok ? setState3(json) : setFlag2(true);
  };
  MountEffectHook(() => {
    setFlag3(isPasskeySupported());
    callback();
  });
  let isMissing = !!state3?.totp,
    canUsePasskey =
      flag3 && (flag2 || MfaVerificationForm__(state3).length > 0),
    isMissing2 =
      !!state3 &&
      !isMissing &&
      (state3.passkeys?.items || []).length > 0 &&
      !canUsePasskey,
    isMissing3 = flag3 && !!state3?.passkeys?.canAddHere,
    isMissing4 = !!state3 || flag2,
    callback2 = ({ codes: codes2, name }) => {
      if (codes2) {
        setEntryName(name);
        setCodes(codes2);
        setState("codes");
      } else callback3();
    },
    callback3 = () => {
      setIsDisabled(true);
      window.location.reload();
    },
    handleClick = async () => {
      if (
        !logoutClearsLocalData ||
        window.confirm(
          _10({
            id: "R446Bm",
          }),
        )
      ) {
        setIsDisabled2(true);
        await onLogout();
      }
    },
    handleSubmit = async (value2) => {
      setFlag(true);
      setError(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/verify",
        body: value2,
      });
      if (!ok) {
        setError(
          getMfaErrorMessage({
            json,
            method: value2.method,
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
      callback3();
    },
    value3 = workspaceName || "TypingMind",
    value4 =
      _ ||
      (canUsePasskey
        ? "passkey"
        : isMissing || flag2
          ? "totp"
          : "recovery_code"),
    value5 = workspaceName ? (
      <Trans
        id="3hDrj-"
        values={{
          workspaceName,
        }}
      />
    ) : (
      <Trans id="z5n1Xp" />
    ),
    value6 = (
      <button
        type="button"
        data-element-id="mfa-required-log-out-button"
        className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
        disabled={isDisabled2}
        onClick={handleClick}
      >
        {isDisabled2 ? <LoadingSpinner /> : null}
        <Trans id="FgAxTj" />
      </button>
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
              {value5}
            </DialogTitle>
            <Text as="p" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
              {isMissing3 ? (
                <Trans
                  id="uiB1qy"
                  values={{
                    workspaceLabel: value3,
                  }}
                />
              ) : (
                <Trans
                  id="H8qvcU"
                  values={{
                    workspaceLabel: value3,
                  }}
                />
              )}
            </Text>
            <ThemedButton
              data-element-id="mfa-required-set-up-button"
              className="mt-5 w-full"
              disabled={!isMissing4}
              onClick={() => setState(isMissing3 ? "choose" : "setup")}
            >
              <Trans id="TqD3H5" />
            </ThemedButton>
            <Stack mt="4" layout="row" justify="end">
              {value6}
            </Stack>
          </div>
        ) : null}
        {state === "choose" ? (
          <MfaMethodChooser
            inDialog={true}
            passkeyDomain={state3?.passkeys?.domainHere}
            cancelLabel={_10({
              id: "iH8pgl",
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
            onConfirmed={({ recoveryCodes, entryName: entryName2 }) =>
              callback2({
                codes: recoveryCodes,
                name: entryName2,
              })
            }
          />
        ) : null}
        {state === "firstPasskey" ? (
          <MfaProofForm
            inDialog={true}
            isFirstFactor={true}
            domain={state3?.passkeys?.domainHere}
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
            onDone={callback3}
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
              {value5}
            </DialogTitle>
            <Text
              as="p"
              mb="4"
              mt="1"
              className={joinClassNames(MUTED_TEXT_CLASS)}
            >
              {isMissing4 ? (
                value4 === "passkey" ? (
                  <Trans id="hxKpuw" />
                ) : value4 === "recovery_code" ? (
                  <Trans id="Cdqn2p" />
                ) : (
                  <Trans id="rgS32K" />
                )
              ) : null}
            </Text>
            {isMissing4 ? (
              <MfaProofCancelButtonView
                data-element-id="mfa-required-verify-form"
                submitLabel={_10({
                  id: "xGVfLh",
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
              <Stack
                role="status"
                aria-label={_10({
                  id: "yQE2r9",
                })}
                layout="row"
                className="min-h-[8rem]"
                align="center"
                justify="center"
              >
                <LoadingSpinner />
              </Stack>
            )}
            {isMissing2 ? (
              <Text
                as="p"
                data-element-id="mfa-required-passkey-elsewhere-note"
                mt="4"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {flag3 ? (
                  <Trans
                    id="UwgguB"
                    values={{
                      workspaceLabel: value3,
                    }}
                  />
                ) : (
                  <Trans
                    id="60xVyt"
                    values={{
                      workspaceLabel: value3,
                    }}
                  />
                )}
              </Text>
            ) : null}
            {isMissing4 && value4 === "recovery_code" ? (
              <p
                className={joinClassNames(
                  MUTED_TEXT_CLASS,
                  "mt-4 border-t border-slate-200 pt-4 dark:border-white/10",
                )}
              >
                <Trans
                  id="BQbOTn"
                  values={{
                    workspaceLabel: value3,
                  }}
                />
              </p>
            ) : null}
            <Stack mt="4" layout="row" justify="end">
              {value6}
            </Stack>
          </div>
        ) : null}
        {state === "codesLeft" ? (
          <div data-element-id="mfa-required-codes-left-panel">
            <DialogTitle
              as="h2"
              className="text-xl font-semibold text-slate-900 dark:text-white"
            >
              {state2 === 0 ? (
                <Trans id="DKqNKj" />
              ) : state2 === 1 ? (
                <Trans id="B39-9u" />
              ) : (
                <Trans
                  id="WEtkTA"
                  values={{
                    remainingCodes: state2,
                  }}
                />
              )}
            </DialogTitle>
            {state2 <= LOW_RECOVERY_CODES_THRESHOLD ? (
              <Text as="p" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <Trans id="OFrY7i" />
              </Text>
            ) : null}
            <ThemedButton
              data-element-id="mfa-required-continue-button"
              className="mt-5 w-full"
              disabled={isDisabled}
              onClick={callback3}
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" />
            </ThemedButton>
          </div>
        ) : null}
      </AppDialog>
    </div>
  );
}
