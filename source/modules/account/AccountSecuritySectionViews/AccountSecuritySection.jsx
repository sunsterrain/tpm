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
export function renderAccountSecuritySection({
  sectionRef,
  divRef,
  e8,
  Z,
  ep,
  e_,
  eh,
  e7,
  EnabledView,
  eF,
  eK,
  e6,
  eQ,
  eV,
  I,
  eC,
  e0,
  eT,
  eZ,
  canUsePasskeysHere,
  eB,
  e4,
  e2,
  e3,
  e5,
  Q,
  eJ,
  e1,
  eY,
  e$,
  eG,
  eW,
  R,
  G,
  ea,
  eH,
  ek,
  F,
  B,
  ev,
  loading,
  error,
  eD,
  eN,
  eU,
  ez,
  eA,
  codes,
  eL,
  entryName,
  finishing,
  eq,
  eI,
  eP,
  eX,
  z,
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
      <div
        ref={divRef}
        data-element-id="account-security-card"
        className={joinClassNames(CARD_BORDER_CLASS, "mt-3 p-4")}
      >
        {"overview" === e8 ? (
          <div data-element-id="user-security-overview-panel">
            {Z ? (
              <p
                data-element-id="account-security-pending-note"
                role="status"
                className={joinClassNames(
                  MUTED_TEXT_CLASS,
                  "mb-3 flex items-center gap-2",
                )}
              >
                <LoadingSpinner />
                <Trans id="PbR51_" />
              </p>
            ) : null}
            {ep ? (
              <div
                role="alert"
                className={joinClassNames(
                  ERROR_NOTICE_CLASS,
                  "flex items-start gap-2",
                )}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div>{ep}</div>
                  <ThemedButton
                    data-element-id="user-security-retry-button"
                    className="mt-2"
                    size="compact"
                    theme="light-slate"
                    onClick={e_}
                  >
                    <Trans id="KDw4GX" />
                  </ThemedButton>
                </div>
              </div>
            ) : eh && !e7 ? (
              <p
                data-element-id="account-security-unavailable-note"
                className={MUTED_TEXT_CLASS}
              >
                <Trans id="2qu9VX" />
              </p>
            ) : eh ? (
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h4
                    data-step-heading={true}
                    tabIndex={-1}
                    className={joinClassNames(
                      FIELD_LABEL_CLASS,
                      "text-base outline-none",
                    )}
                  >
                    <Trans id="EIU345" />
                  </h4>
                  <EnabledView enabled={eF} />
                </div>
                {eF ? (
                  <dl className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm">
                    <div
                      data-element-id="user-security-authenticator-row"
                      className="flex flex-col gap-1 pb-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <dt className="font-medium text-slate-900 dark:text-white">
                          <Trans id="H7qgYQ" />
                        </dt>
                        <dd className="text-slate-600 dark:text-slate-400">
                          {eK && e6 ? (
                            <Trans
                              id="-4lEiN"
                              values={{
                                addedDate: e6,
                              }}
                            />
                          ) : null}
                          {eQ ? (
                            <p
                              data-element-id="user-security-backup-note"
                              className="break-words"
                            >
                              <Trans id="riZcoL" />
                            </p>
                          ) : null}
                        </dd>
                      </div>
                      {eK && eV ? (
                        <button
                          type="button"
                          data-element-id="user-security-remove-authenticator-button"
                          aria-label={I({
                            id: "OH33zi",
                          })}
                          className={joinClassNames(
                            DANGER_LINK_CLASS,
                            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
                          )}
                          onClick={() => {
                            eC(e0);
                            eT("removeAuthenticator");
                          }}
                        >
                          <Trans id="t_YqKh" />
                        </button>
                      ) : null}
                      {eK ? null : (
                        <button
                          type="button"
                          data-element-id="user-security-add-authenticator-button"
                          className={joinClassNames(
                            LINK_BUTTON_CLASS,
                            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
                          )}
                          onClick={() => eT("addAuthenticator")}
                        >
                          <Trans id="ULm7Fz" />
                        </button>
                      )}
                    </div>
                    {eh.passkeys ? (
                      <PasskeyManagement
                        passkeys={eh.passkeys}
                        canRemove={eK || eZ.length > 1}
                        canUsePasskeysHere={canUsePasskeysHere}
                        onAdd={() =>
                          eB({
                            nextView: "addPasskey",
                          })
                        }
                        onRename={(e) =>
                          eB({
                            nextView: "renamePasskey",
                            passkey: e,
                          })
                        }
                        onRemove={(e) =>
                          eB({
                            nextView: "removePasskey",
                            passkey: e,
                          })
                        }
                      />
                    ) : null}
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-3">
                      <div>
                        <dt className="font-medium text-slate-900 dark:text-white">
                          <Trans id="x5rgeJ" />
                        </dt>
                        <dd className="text-slate-600 dark:text-slate-400">
                          {e4 && 0 === e2 ? <Trans id="pHea0a" /> : null}
                          {e4 && e3 ? (
                            <span
                              data-element-id="user-security-low-codes-warning"
                              className="text-amber-700 dark:text-amber-400"
                            >
                              <Trans
                                id="nX4FfC"
                                values={{
                                  remaining: e2,
                                  total: e5,
                                }}
                              />
                            </span>
                          ) : null}
                          {e4 && e2 > LOW_RECOVERY_CODES_THRESHOLD ? (
                            <Trans
                              id="UWAieZ"
                              values={{
                                remaining: e2,
                                total: e5,
                              }}
                            />
                          ) : null}
                        </dd>
                      </div>
                      <button
                        type="button"
                        data-element-id="user-security-new-codes-button"
                        className={joinClassNames(
                          LINK_BUTTON_CLASS,
                          "-my-2.5 py-2.5",
                        )}
                        disabled={!Q}
                        onClick={() => eT("newCodes")}
                      >
                        <Trans id="xMp41t" />
                      </button>
                    </div>
                  </dl>
                ) : (
                  <p className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                    {eJ ? <Trans id="Wk2T67" /> : <Trans id="ZyEPYY" />}
                  </p>
                )}
                <div
                  className={joinClassNames(
                    "flex flex-wrap items-center gap-3",
                    eF
                      ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10"
                      : "mt-4",
                  )}
                >
                  {eF && e1 ? (
                    <p
                      data-element-id="user-security-required-note"
                      className={MUTED_TEXT_CLASS}
                    >
                      <Trans id="t-edqY" />
                    </p>
                  ) : eF ? (
                    <button
                      type="button"
                      data-element-id="user-security-turn-off-button"
                      className={joinClassNames(
                        DANGER_LINK_CLASS,
                        "-my-2.5 py-2.5",
                      )}
                      onClick={() => eT("disable")}
                    >
                      <Trans id="hY1AcQ" />
                    </button>
                  ) : (
                    <ThemedButton
                      data-element-id="user-security-set-up-button"
                      disabled={!Q}
                      onClick={() => eT(eJ ? "choose" : "setup")}
                    >
                      <Trans id="TqD3H5" />
                    </ThemedButton>
                  )}
                </div>
              </div>
            ) : (
              <div
                data-element-id="account-security-loading"
                role="status"
                aria-label={I({
                  id: "GMRbKz",
                })}
                className="flex min-h-[7.5rem] items-center justify-center"
              >
                <LoadingSpinner />
              </div>
            )}
          </div>
        ) : null}
        {"choose" === e8 ? (
          <MfaMethodChooser
            passkeyDomain={eY}
            onCancel={() => eT("overview")}
            onChoose={(e) => eT("passkey" === e ? "firstPasskey" : "setup")}
          />
        ) : null}
        {"setup" === e8 || "addAuthenticator" === e8 ? (
          <MfaRecoveryCodesSetupPanel
            isSecondFactor={"addAuthenticator" === e8}
            needsProof={"addAuthenticator" === e8 && e0}
            canUsePasskeyProof={e$}
            onCancel={() => {
              eT("overview");
              e_();
            }}
            onConfirmingChange={"setup" === e8 ? eG : void 0}
            onConfirmed={({ recoveryCodes, entryName: t }) => {
              if (recoveryCodes)
                eW({
                  codes: recoveryCodes,
                  name: t,
                });
              else {
                R(G);
                ea(false);
                eH({
                  message: I({
                    id: "EkBBhW",
                  }),
                });
              }
            }}
          />
        ) : null}
        {"firstPasskey" === e8 ? (
          <MfaProofForm
            isFirstFactor={true}
            domain={eY}
            needsCode={false}
            onBusyChange={ek}
            onConfirmingChange={eG}
            onCancel={() => {
              eT("overview");
              e_();
            }}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes)
                eW({
                  codes: recoveryCodes,
                  name: null,
                });
              else {
                R(G);
                ea(false);
                eH({
                  message: I({
                    id: "vX10em",
                  }),
                });
              }
            }}
          />
        ) : null}
        {"addPasskey" === e8 ? (
          <MfaProofForm
            needsCode={!eh?.canChangePasskeysWithoutCode}
            hasAuthenticator={eK}
            canUsePasskeyProof={e$}
            onBusyChange={ek}
            onCancel={() => eT("overview")}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes) {
                F.current = B();
                eW({
                  codes: recoveryCodes,
                  name: null,
                });
                return;
              }
              eH({
                message: I({
                  id: "vX10em",
                }),
              });
            }}
          />
        ) : null}
        {"renamePasskey" === e8 && ev ? (
          <div data-element-id="user-security-rename-passkey-panel">
            <div className="space-y-0.5 mb-4">
              <DialogSectionHeading>
                <Trans id="0pUIUu" />
              </DialogSectionHeading>
            </div>
            <UserSecurityPasskeyNameFormView
              initialName={ev.name}
              submitLabel={I({
                id: "Acf6vF",
              })}
              cancelLabel={I({
                id: "dEgA5A",
              })}
              loading={loading}
              error={error}
              onSubmit={eD}
              onCancel={() => eT("overview")}
            />
          </div>
        ) : null}
        {"removePasskey" === e8 && ev ? (
          <div data-element-id="user-security-remove-passkey-panel">
            <div className="space-y-0.5 mb-4">
              <DialogSectionHeading className="break-words">
                <Trans
                  id="wQUy6Y"
                  values={{
                    0: ev.name,
                  }}
                />
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                <Trans id="AqVzP6" />
              </p>
            </div>
            {eN ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-passkey-code-form"
                submitLabel={I({
                  id: "IGepJ3",
                })}
                submitTheme="red"
                hasAuthenticator={eK}
                canUsePasskey={e$}
                onSubmit={eU}
                onCancel={() => eT("overview")}
                loading={loading}
                error={error}
                key={String(e$)}
              />
            ) : (
              <div className="flex flex-col gap-3">
                {error ? (
                  <div
                    role="alert"
                    className={joinClassNames(
                      ERROR_NOTICE_CLASS,
                      "flex items-start gap-2",
                    )}
                  >
                    <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="min-w-0 flex-1">{error}</div>
                  </div>
                ) : null}
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => eT("overview")}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => eU()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="IGepJ3" />
                  </ThemedButton>
                </div>
              </div>
            )}
          </div>
        ) : null}
        {"removeAuthenticator" === e8 ? (
          <div data-element-id="user-security-remove-authenticator-panel">
            <div className="space-y-0.5 mb-4">
              <DialogSectionHeading>
                <Trans id="6cnTsp" />
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                <Trans id="hHcHgR" />
              </p>
            </div>
            {eN ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-authenticator-proof-form"
                submitLabel={I({
                  id: "OH33zi",
                })}
                submitTheme="red"
                hasAuthenticator={true}
                canUsePasskey={e$}
                onSubmit={ez}
                onCancel={() => eT("overview")}
                loading={loading}
                error={error}
                key={String(e$)}
              />
            ) : (
              <div className="flex flex-col gap-3">
                {error ? (
                  <div
                    role="alert"
                    className={joinClassNames(
                      ERROR_NOTICE_CLASS,
                      "flex items-start gap-2",
                    )}
                  >
                    <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <div className="min-w-0 flex-1">{error}</div>
                  </div>
                ) : null}
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => eT("overview")}
                  >
                    <Trans id="dEgA5A" />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => ez()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="OH33zi" />
                  </ThemedButton>
                </div>
              </div>
            )}
          </div>
        ) : null}
        {eA && codes && eL ? (
          <MfaRecoveryCodesPanel
            codes={codes}
            entryName={entryName}
            finishing={finishing}
            onDone={eq}
          />
        ) : null}
        {"newCodes" === e8 || "disable" === e8 ? (
          <div data-element-id="user-security-verify-panel">
            <div className="space-y-0.5 mb-4">
              <DialogSectionHeading>
                {"newCodes" === e8 ? (
                  <Trans id="xMp41t" />
                ) : (
                  <Trans id="bHPcbJ" />
                )}
              </DialogSectionHeading>
              <p className={MUTED_TEXT_CLASS}>
                {"newCodes" === e8 ? (
                  <Trans id="lJI2af" />
                ) : (
                  <Trans id="eMF4JZ" />
                )}
              </p>
            </div>
            {"newCodes" === e8 && eh?.canGetNewCodesWithoutCode ? (
              <div className="flex flex-wrap justify-end gap-3">
                {error ? (
                  <div
                    role="alert"
                    className={joinClassNames(ERROR_NOTICE_CLASS, "w-full")}
                  >
                    {error}
                  </div>
                ) : null}
                <ThemedButton
                  data-element-id="user-security-new-codes-cancel-button"
                  theme="light-slate"
                  disabled={loading}
                  onClick={() => eT("overview")}
                >
                  <Trans id="dEgA5A" />
                </ThemedButton>
                <ThemedButton
                  data-element-id="user-security-new-codes-confirm-button"
                  disabled={loading || !Q}
                  onClick={() =>
                    eI({
                      confirmRotation: true,
                    })
                  }
                >
                  {loading ? <LoadingSpinner /> : null}
                  <Trans id="xMp41t" />
                </ThemedButton>
              </div>
            ) : (
              <MfaProofCancelButtonView
                data-element-id="user-security-verify-form"
                submitLabel={
                  "newCodes" === e8
                    ? I({
                        id: "xMp41t",
                      })
                    : I({
                        id: "hY1AcQ",
                      })
                }
                submitTheme={"newCodes" === e8 ? "blue" : "red"}
                onSubmit={"newCodes" === e8 ? eI : eP}
                hasAuthenticator={eK}
                canUsePasskey={e$}
                unavailableMessage={
                  canUsePasskeysHere
                    ? I({
                        id: "DlIYAK",
                        values: {
                          passkeyDomains: eX,
                        },
                      })
                    : I({
                        id: "fYHT1Q",
                        values: {
                          passkeyDomains: eX,
                        },
                      })
                }
                allowRecoveryCode={"newCodes" === e8}
                onCancel={() => eT("overview")}
                loading={loading}
                disabled={"newCodes" === e8 && !Q}
                error={error}
                key={z}
              />
            )}
          </div>
        ) : null}
      </div>
      <div ref={divRef2} aria-hidden="true" />
    </section>
  );
}
