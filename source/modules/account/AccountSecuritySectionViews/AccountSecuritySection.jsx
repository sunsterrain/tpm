import { DialogSectionHeading } from "../../ui/DialogSectionHeading.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import {
  FIELD_TITLE_CLASS,
  CARD_BORDER_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
  DANGER_LINK_CLASS,
  LINK_BUTTON_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { Trans } from "@lingui/react";
import { PasskeyManagement } from "../PasskeyManagement.jsx";
import { LOW_RECOVERY_CODES_THRESHOLD } from "../MfaVerificationForm.jsx";
import { MfaMethodChooser } from "../MfaMethodChooser.jsx";
import { MfaRecoveryCodesSetupPanel } from "../MfaRecoveryCodesPanel.jsx";
import { MfaProofForm } from "../MfaProofForm.jsx";
import { UserSecurityPasskeyNameFormView } from "../MfaProofForm.jsx";
import { MfaProofCancelButtonView } from "../MfaProofForm.jsx";
import { MfaRecoveryCodesPanel } from "../MfaRecoveryCodesPanel.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TermLabel } from "../../components/common/TermLabel.jsx";
import { TermValue } from "../../components/common/TermValue.jsx";
export function AccountSecuritySectionView({
  sectionRef,
  divRef,
  e8: value,
  Z: Z10,
  ep: ep2,
  e_: e_2,
  eh: eh2,
  e7: value2,
  EnabledView,
  eF: eF2,
  eK: eK2,
  e6: value3,
  eQ: eQ2,
  eV: eV2,
  I: I10,
  eC: eC2,
  e0: value4,
  eT: eT2,
  eZ: eZ2,
  canUsePasskeysHere,
  eB: eB2,
  e4: value5,
  e2: value6,
  e3: value7,
  e5: value8,
  Q: Q10,
  eJ: eJ2,
  e1: value9,
  eY: eY2,
  e$: e$2,
  eG: eG2,
  eW: eW2,
  R: R10,
  G: G10,
  ea: ea2,
  eH: eH2,
  ek: ek2,
  F: F10,
  B: B10,
  ev: ev2,
  loading,
  error,
  eD: eD2,
  eN: eN2,
  eU: eU2,
  ez: ez2,
  eA: eA2,
  codes,
  eL: eL2,
  entryName,
  finishing,
  eq: eq2,
  eI: eI2,
  eP: eP2,
  eX: eX2,
  z: value10,
  divRef2,
}) {
  return (
    <section
      ref={sectionRef}
      id="account-security"
      data-element-id="account-security-section"
      aria-labelledby="account-security-title"
      className="scroll-mt-4"
    >
      <h3
        id="account-security-title"
        tabIndex={-1}
        className={joinClassNames(FIELD_TITLE_CLASS, "outline-none")}
      >
        <Trans id="a3LDKx" />
      </h3>
      <Stack
        ref={divRef}
        data-element-id="account-security-card"
        padding="4"
        mt="3"
        className={joinClassNames(CARD_BORDER_CLASS)}
      >
        {value === "overview" ? (
          <div data-element-id="user-security-overview-panel">
            {Z10 ? (
              <Text
                as="p"
                data-element-id="account-security-pending-note"
                role="status"
                layout="row"
                gap="2"
                mb="3"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                <LoadingSpinner />
                <Trans id="PbR51_" />
              </Text>
            ) : null}
            {ep2 ? (
              <Stack
                role="alert"
                layout="row"
                align="start"
                gap="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <Stack minZero grow>
                  <div>{ep2}</div>
                  <ThemedButton
                    data-element-id="user-security-retry-button"
                    className="mt-2"
                    size="compact"
                    theme="light-slate"
                    onClick={e_2}
                  >
                    <Trans id="KDw4GX" />
                  </ThemedButton>
                </Stack>
              </Stack>
            ) : eh2 && !value2 ? (
              <p
                data-element-id="account-security-unavailable-note"
                className={MUTED_TEXT_CLASS}
              >
                <Trans id="2qu9VX" />
              </p>
            ) : eh2 ? (
              <div>
                <Stack layout="wrap" align="center" gapX="3" gapY="2">
                  <Text
                    as="h4"
                    data-step-heading={true}
                    tabIndex={-1}
                    scale="base"
                    className={joinClassNames(
                      "outline-none",
                      FIELD_LABEL_CLASS,
                    )}
                  >
                    <Trans id="EIU345" />
                  </Text>
                  <EnabledView enabled={eF2} />
                </Stack>
                {eF2 ? (
                  <dl className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm">
                    <Stack
                      data-element-id="user-security-authenticator-row"
                      layout="column"
                      gap="1"
                      pb="3"
                      responsiveRow
                      className="sm:items-center sm:justify-between"
                      gapSm="4"
                    >
                      <Stack minZero grow>
                        <TermLabel>
                          <Trans id="H7qgYQ" />
                        </TermLabel>
                        <TermValue>
                          {eK2 && value3 ? (
                            <Trans
                              id="-4lEiN"
                              values={{
                                addedDate: value3,
                              }}
                            />
                          ) : null}
                          {eQ2 ? (
                            <p
                              data-element-id="user-security-backup-note"
                              className="break-words"
                            >
                              <Trans id="riZcoL" />
                            </p>
                          ) : null}
                        </TermValue>
                      </Stack>
                      {eK2 && eV2 ? (
                        <button
                          type="button"
                          data-element-id="user-security-remove-authenticator-button"
                          aria-label={I10({
                            id: "OH33zi",
                          })}
                          className={joinClassNames(
                            DANGER_LINK_CLASS,
                            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
                          )}
                          onClick={() => {
                            eC2(value4);
                            eT2("removeAuthenticator");
                          }}
                        >
                          <Trans id="t_YqKh" />
                        </button>
                      ) : null}
                      {eK2 ? null : (
                        <button
                          type="button"
                          data-element-id="user-security-add-authenticator-button"
                          className={joinClassNames(
                            LINK_BUTTON_CLASS,
                            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
                          )}
                          onClick={() => eT2("addAuthenticator")}
                        >
                          <Trans id="ULm7Fz" />
                        </button>
                      )}
                    </Stack>
                    {eh2.passkeys ? (
                      <PasskeyManagement
                        passkeys={eh2.passkeys}
                        canRemove={eK2 || eZ2.length > 1}
                        canUsePasskeysHere={canUsePasskeysHere}
                        onAdd={() =>
                          eB2({
                            nextView: "addPasskey",
                          })
                        }
                        onRename={(event) =>
                          eB2({
                            nextView: "renamePasskey",
                            passkey: event,
                          })
                        }
                        onRemove={(event) =>
                          eB2({
                            nextView: "removePasskey",
                            passkey: event,
                          })
                        }
                      />
                    ) : null}
                    <Stack
                      layout="wrap"
                      align="center"
                      justify="between"
                      gapX="4"
                      gapY="1"
                      pt="3"
                    >
                      <div>
                        <TermLabel>
                          <Trans id="x5rgeJ" />
                        </TermLabel>
                        <TermValue>
                          {value5 && value6 === 0 ? (
                            <Trans id="pHea0a" />
                          ) : null}
                          {value5 && value7 ? (
                            <span
                              data-element-id="user-security-low-codes-warning"
                              className="text-amber-700 dark:text-amber-400"
                            >
                              <Trans
                                id="nX4FfC"
                                values={{
                                  remaining: value6,
                                  total: value8,
                                }}
                              />
                            </span>
                          ) : null}
                          {value5 && value6 > LOW_RECOVERY_CODES_THRESHOLD ? (
                            <Trans
                              id="UWAieZ"
                              values={{
                                remaining: value6,
                                total: value8,
                              }}
                            />
                          ) : null}
                        </TermValue>
                      </div>
                      <button
                        type="button"
                        data-element-id="user-security-new-codes-button"
                        className={joinClassNames(
                          LINK_BUTTON_CLASS,
                          "-my-2.5 py-2.5",
                        )}
                        disabled={!Q10}
                        onClick={() => eT2("newCodes")}
                      >
                        <Trans id="xMp41t" />
                      </button>
                    </Stack>
                  </dl>
                ) : (
                  <Text
                    as="p"
                    mt="1"
                    className={joinClassNames(MUTED_TEXT_CLASS)}
                  >
                    {eJ2 ? <Trans id="Wk2T67" /> : <Trans id="ZyEPYY" />}
                  </Text>
                )}
                <Stack
                  layout="wrap"
                  align="center"
                  gap="3"
                  className={joinClassNames(
                    eF2
                      ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10"
                      : "mt-4",
                  )}
                >
                  {eF2 && value9 ? (
                    <p
                      data-element-id="user-security-required-note"
                      className={MUTED_TEXT_CLASS}
                    >
                      <Trans id="t-edqY" />
                    </p>
                  ) : eF2 ? (
                    <button
                      type="button"
                      data-element-id="user-security-turn-off-button"
                      className={joinClassNames(
                        DANGER_LINK_CLASS,
                        "-my-2.5 py-2.5",
                      )}
                      onClick={() => eT2("disable")}
                    >
                      <Trans id="hY1AcQ" />
                    </button>
                  ) : (
                    <ThemedButton
                      data-element-id="user-security-set-up-button"
                      disabled={!Q10}
                      onClick={() => eT2(eJ2 ? "choose" : "setup")}
                    >
                      <Trans id="TqD3H5" />
                    </ThemedButton>
                  )}
                </Stack>
              </div>
            ) : (
              <Stack
                data-element-id="account-security-loading"
                role="status"
                aria-label={I10({
                  id: "GMRbKz",
                })}
                layout="row"
                className="min-h-[7.5rem]"
                align="center"
                justify="center"
              >
                <LoadingSpinner />
              </Stack>
            )}
          </div>
        ) : null}
        {value === "choose" ? (
          <MfaMethodChooser
            passkeyDomain={eY2}
            onCancel={() => eT2("overview")}
            onChoose={(event) =>
              eT2(event === "passkey" ? "firstPasskey" : "setup")
            }
          />
        ) : null}
        {value === "setup" || value === "addAuthenticator" ? (
          <MfaRecoveryCodesSetupPanel
            isSecondFactor={value === "addAuthenticator"}
            needsProof={value === "addAuthenticator" && value4}
            canUsePasskeyProof={e$2}
            onCancel={() => {
              eT2("overview");
              e_2();
            }}
            onConfirmingChange={value === "setup" ? eG2 : undefined}
            onConfirmed={({ recoveryCodes, entryName: entryName2 }) => {
              if (recoveryCodes)
                eW2({
                  codes: recoveryCodes,
                  name: entryName2,
                });
              else {
                R10(G10);
                ea2(false);
                eH2({
                  message: I10({
                    id: "EkBBhW",
                  }),
                });
              }
            }}
          />
        ) : null}
        {value === "firstPasskey" ? (
          <MfaProofForm
            isFirstFactor={true}
            domain={eY2}
            needsCode={false}
            onBusyChange={ek2}
            onConfirmingChange={eG2}
            onCancel={() => {
              eT2("overview");
              e_2();
            }}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes)
                eW2({
                  codes: recoveryCodes,
                  name: null,
                });
              else {
                R10(G10);
                ea2(false);
                eH2({
                  message: I10({
                    id: "vX10em",
                  }),
                });
              }
            }}
          />
        ) : null}
        {value === "addPasskey" ? (
          <MfaProofForm
            needsCode={!eh2?.canChangePasskeysWithoutCode}
            hasAuthenticator={eK2}
            canUsePasskeyProof={e$2}
            onBusyChange={ek2}
            onCancel={() => eT2("overview")}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes) {
                F10.current = B10();
                eW2({
                  codes: recoveryCodes,
                  name: null,
                });
                return;
              }
              eH2({
                message: I10({
                  id: "vX10em",
                }),
              });
            }}
          />
        ) : null}
        {value === "renamePasskey" && ev2 ? (
          <div data-element-id="user-security-rename-passkey-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                <Trans id="0pUIUu" />
              </DialogSectionHeading>
            </Stack>
            <UserSecurityPasskeyNameFormView
              initialName={ev2.name}
              submitLabel={I10({
                id: "Acf6vF",
              })}
              cancelLabel={I10({
                id: "dEgA5A",
              })}
              loading={loading}
              error={error}
              onSubmit={eD2}
              onCancel={() => eT2("overview")}
            />
          </div>
        ) : null}
        {value === "removePasskey" && ev2 ? (
          <div data-element-id="user-security-remove-passkey-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading className="break-words">
                <Trans
                  id="wQUy6Y"
                  values={{
                    0: ev2.name,
                  }}
                />
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                <Trans id="AqVzP6" />
              </p>
            </Stack>
            {eN2 ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-passkey-code-form"
                submitLabel={I10({
                  id: "IGepJ3",
                })}
                submitTheme="red"
                hasAuthenticator={eK2}
                canUsePasskey={e$2}
                onSubmit={eU2}
                onCancel={() => eT2("overview")}
                loading={loading}
                error={error}
                key={String(e$2)}
              />
            ) : (
              <Stack layout="column" gap="3">
                {error ? (
                  <Stack
                    role="alert"
                    layout="row"
                    align="start"
                    gap="2"
                    className={joinClassNames(ERROR_NOTICE_CLASS)}
                  >
                    <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <Stack minZero grow>
                      {error}
                    </Stack>
                  </Stack>
                ) : null}
                <Stack
                  layout="row"
                  className="flex-col-reverse"
                  gap="2"
                  responsiveRow
                  extraClassName="sm:justify-end"
                >
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => eT2("overview")}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => eU2()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="IGepJ3" />
                  </ThemedButton>
                </Stack>
              </Stack>
            )}
          </div>
        ) : null}
        {value === "removeAuthenticator" ? (
          <div data-element-id="user-security-remove-authenticator-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                <Trans id="6cnTsp" />
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                <Trans id="hHcHgR" />
              </p>
            </Stack>
            {eN2 ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-authenticator-proof-form"
                submitLabel={I10({
                  id: "OH33zi",
                })}
                submitTheme="red"
                hasAuthenticator={true}
                canUsePasskey={e$2}
                onSubmit={ez2}
                onCancel={() => eT2("overview")}
                loading={loading}
                error={error}
                key={String(e$2)}
              />
            ) : (
              <Stack layout="column" gap="3">
                {error ? (
                  <Stack
                    role="alert"
                    layout="row"
                    align="start"
                    gap="2"
                    className={joinClassNames(ERROR_NOTICE_CLASS)}
                  >
                    <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <Stack minZero grow>
                      {error}
                    </Stack>
                  </Stack>
                ) : null}
                <Stack
                  layout="row"
                  className="flex-col-reverse"
                  gap="2"
                  responsiveRow
                  extraClassName="sm:justify-end"
                >
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => eT2("overview")}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => ez2()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="OH33zi" />
                  </ThemedButton>
                </Stack>
              </Stack>
            )}
          </div>
        ) : null}
        {eA2 && codes && eL2 ? (
          <MfaRecoveryCodesPanel
            codes={codes}
            entryName={entryName}
            finishing={finishing}
            onDone={eq2}
          />
        ) : null}
        {value === "newCodes" || value === "disable" ? (
          <div data-element-id="user-security-verify-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                {value === "newCodes" ? (
                  <Trans id="xMp41t" />
                ) : (
                  <Trans id="bHPcbJ" />
                )}
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                {value === "newCodes" ? (
                  <Trans id="lJI2af" />
                ) : (
                  <Trans id="eMF4JZ" />
                )}
              </p>
            </Stack>
            {value === "newCodes" && eh2?.canGetNewCodesWithoutCode ? (
              <Stack layout="wrap" justify="end" gap="3">
                {error ? (
                  <Stack
                    role="alert"
                    fullWidth
                    className={joinClassNames(ERROR_NOTICE_CLASS)}
                  >
                    {error}
                  </Stack>
                ) : null}
                <ThemedButton
                  data-element-id="user-security-new-codes-cancel-button"
                  theme="light-slate"
                  disabled={loading}
                  onClick={() => eT2("overview")}
                >
                  <Trans id="dEgA5A" />
                </ThemedButton>
                <ThemedButton
                  data-element-id="user-security-new-codes-confirm-button"
                  disabled={loading || !Q10}
                  onClick={() =>
                    eI2({
                      confirmRotation: true,
                    })
                  }
                >
                  {loading ? <LoadingSpinner /> : null}
                  <Trans id="xMp41t" />
                </ThemedButton>
              </Stack>
            ) : (
              <MfaProofCancelButtonView
                data-element-id="user-security-verify-form"
                submitLabel={
                  value === "newCodes"
                    ? I10({
                        id: "xMp41t",
                      })
                    : I10({
                        id: "hY1AcQ",
                      })
                }
                submitTheme={value === "newCodes" ? "blue" : "red"}
                onSubmit={value === "newCodes" ? eI2 : eP2}
                hasAuthenticator={eK2}
                canUsePasskey={e$2}
                unavailableMessage={
                  canUsePasskeysHere
                    ? I10({
                        id: "DlIYAK",
                        values: {
                          passkeyDomains: eX2,
                        },
                      })
                    : I10({
                        id: "fYHT1Q",
                        values: {
                          passkeyDomains: eX2,
                        },
                      })
                }
                allowRecoveryCode={value === "newCodes"}
                onCancel={() => eT2("overview")}
                loading={loading}
                disabled={value === "newCodes" && !Q10}
                error={error}
                key={value10}
              />
            )}
          </div>
        ) : null}
      </Stack>
      <div ref={divRef2} aria-hidden="true" />
    </section>
  );
}
