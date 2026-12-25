import { DialogSectionHeading } from "../../ui/DialogSectionHeading.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import {
  CARD_BORDER_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
  DANGER_LINK_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { FormTitle } from "../../components/ui/FormTitle.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { TextLinkButton } from "../../components/ui/TextLinkButton.jsx";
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
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TermLabel } from "../../components/common/TermLabel.jsx";
import { TermValue } from "../../components/common/TermValue.jsx";
import { WarningAlert } from "../../components/blocks/WarningAlert.jsx";
export function AccountSecuritySectionView({
  sectionRef,
  divRef,
  activeView,
  Z10: isRequestPending,
  mfaErrorMessage,
  refreshStatus: e_2,
  json,
  isMissing,
  EnabledView,
  isMissing2: enabled,
  hasAuthenticator,
  addedDate,
  isMissing3,
  matches,
  _,
  setFlag,
  isMissing4,
  handleUpdateState,
  passkeysItems,
  canUsePasskeysHere,
  handleUpdateState2,
  isMissing5,
  remaining,
  matches2,
  total,
  isMissing6,
  isMissing7,
  isMfaSatisfied,
  passkeyDomain,
  matches3: e$2,
  handleConfirmingChange,
  handleReleasePending,
  releasePending,
  userID,
  setFlag2,
  handleRefreshStatus,
  handleBusyChange,
  requestIDRef,
  nextRequestID,
  passkey,
  loading,
  error,
  handleRefreshStatus2,
  eN: needsProof,
  handleMfaProofCancelButtonSubmit,
  handleMfaProofCancelButtonSubmit2,
  matches4: matches3,
  codes,
  matches5: matches4,
  entryName,
  finishing,
  onDone,
  handleForEach,
  submitSecurityForm,
  passkeyDomains,
  value10: proofKey,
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
      <FormTitle
        id="account-security-title"
        tabIndex={-1}
        className="outline-none"
      >
        <Trans id="a3LDKx" /* Security */ />
      </FormTitle>
      <Stack
        ref={divRef}
        data-element-id="account-security-card"
        padding="4"
        mt="3"
        className={joinClassNames(CARD_BORDER_CLASS)}
      >
        {activeView === "overview" ? (
          <div data-element-id="user-security-overview-panel">
            {isRequestPending ? (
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
            {mfaErrorMessage ? (
              <Stack
                role="alert"
                layout="row"
                align="start"
                gap="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <Stack minZero grow>
                  <div>{mfaErrorMessage}</div>
                  <ThemedButton
                    data-element-id="user-security-retry-button"
                    mt="2"
                    size="compact"
                    theme="light-slate"
                    onClick={e_2}
                  >
                    <Trans id="KDw4GX" /* Try again */ />
                  </ThemedButton>
                </Stack>
              </Stack>
            ) : json && !isMissing ? (
              <MutedText
                as="p"
                data-element-id="account-security-unavailable-note"
              >
                <Trans
                  id="2qu9VX" /* Two-factor authentication isn't available in this workspace. */
                />
              </MutedText>
            ) : json ? (
              <div>
                <WrappingRow align="center" gapX="3" gapY="2">
                  <Heading
                    level={4}
                    data-step-heading={true}
                    tabIndex={-1}
                    scale="base"
                    className={joinClassNames(
                      "outline-none",
                      FIELD_LABEL_CLASS,
                    )}
                  >
                    <Trans id="EIU345" /* Two-factor authentication */ />
                  </Heading>
                  <EnabledView enabled={enabled} />
                </WrappingRow>
                {enabled ? (
                  <dl className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm">
                    <Column
                      data-element-id="user-security-authenticator-row"
                      gap="1"
                      pb="3"
                      responsiveRow
                      alignSm="center"
                      justifySm="between"
                      gapSm="4"
                    >
                      <Stack minZero grow>
                        <TermLabel>
                          <Trans id="H7qgYQ" /* Authenticator app */ />
                        </TermLabel>
                        <TermValue>
                          {hasAuthenticator && addedDate ? (
                            <Trans
                              id="-4lEiN"
                              /* Added {addedDate} */ values={{
                                addedDate,
                              }}
                            />
                          ) : null}
                          {isMissing3 ? (
                            <p
                              data-element-id="user-security-backup-note"
                              className="break-words"
                            >
                              <Trans
                                id="riZcoL" /* Not set up. Add one to log in where your passkeys don't work, such as the desktop app. */
                              />
                            </p>
                          ) : null}
                        </TermValue>
                      </Stack>
                      {hasAuthenticator && matches ? (
                        <button
                          type="button"
                          data-element-id="user-security-remove-authenticator-button"
                          aria-label={_({
                            id: "OH33zi" /* Remove authenticator app */,
                          })}
                          className={joinClassNames(
                            DANGER_LINK_CLASS,
                            "shrink-0 self-start -my-2.5 py-2.5 sm:self-center",
                          )}
                          onClick={() => {
                            setFlag(isMissing4);
                            handleUpdateState("removeAuthenticator");
                          }}
                        >
                          <Trans id="t_YqKh" /* Remove */ />
                        </button>
                      ) : null}
                      {hasAuthenticator ? null : (
                        <TextLinkButton
                          type="button"
                          data-element-id="user-security-add-authenticator-button"
                          className="shrink-0 self-start -my-2.5 py-2.5 sm:self-center"
                          onClick={() => handleUpdateState("addAuthenticator")}
                        >
                          <Trans id="ULm7Fz" /* Add an authenticator app */ />
                        </TextLinkButton>
                      )}
                    </Column>
                    {json.passkeys ? (
                      <PasskeyManagement
                        passkeys={json.passkeys}
                        canRemove={hasAuthenticator || passkeysItems.length > 1}
                        canUsePasskeysHere={canUsePasskeysHere}
                        onAdd={() =>
                          handleUpdateState2({
                            nextView: "addPasskey",
                          })
                        }
                        onRename={(event) =>
                          handleUpdateState2({
                            nextView: "renamePasskey",
                            passkey: event,
                          })
                        }
                        onRemove={(event) =>
                          handleUpdateState2({
                            nextView: "removePasskey",
                            passkey: event,
                          })
                        }
                      />
                    ) : null}
                    <WrappingRow
                      align="center"
                      justify="between"
                      gapX="4"
                      gapY="1"
                      pt="3"
                    >
                      <div>
                        <TermLabel>
                          <Trans id="x5rgeJ" /* Recovery codes */ />
                        </TermLabel>
                        <TermValue>
                          {isMissing5 && remaining === 0 ? (
                            <Trans
                              id="pHea0a" /* None left. Get new codes so that you can still log in without your other methods. */
                            />
                          ) : null}
                          {isMissing5 && matches2 ? (
                            <span
                              data-element-id="user-security-low-codes-warning"
                              className="text-amber-700 dark:text-amber-400"
                            >
                              <Trans
                                id="nX4FfC"
                                /* {remaining} of {total} left. Running low. */ values={{
                                  remaining,
                                  total,
                                }}
                              />
                            </span>
                          ) : null}
                          {isMissing5 &&
                          remaining > LOW_RECOVERY_CODES_THRESHOLD ? (
                            <Trans
                              id="UWAieZ"
                              /* {remaining} of {total} left */ values={{
                                remaining,
                                total,
                              }}
                            />
                          ) : null}
                        </TermValue>
                      </div>
                      <TextLinkButton
                        type="button"
                        data-element-id="user-security-new-codes-button"
                        className="-my-2.5 py-2.5"
                        disabled={!isMissing6}
                        onClick={() => handleUpdateState("newCodes")}
                      >
                        <Trans id="xMp41t" /* Get new codes */ />
                      </TextLinkButton>
                    </WrappingRow>
                  </dl>
                ) : (
                  <Paragraph
                    mt="1"
                    className={joinClassNames(MUTED_TEXT_CLASS)}
                  >
                    {isMissing7 ? (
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
                    enabled
                      ? "mt-3 border-t border-slate-200 pt-3 dark:border-white/10"
                      : "mt-4",
                  )}
                >
                  {enabled && isMfaSatisfied ? (
                    <MutedText
                      as="p"
                      data-element-id="user-security-required-note"
                    >
                      <Trans
                        id="t-edqY" /* Your workspace requires 2FA, so it can't be turned off. */
                      />
                    </MutedText>
                  ) : enabled ? (
                    <button
                      type="button"
                      data-element-id="user-security-turn-off-button"
                      className={joinClassNames(
                        DANGER_LINK_CLASS,
                        "-my-2.5 py-2.5",
                      )}
                      onClick={() => handleUpdateState("disable")}
                    >
                      <Trans id="hY1AcQ" /* Turn off 2FA */ />
                    </button>
                  ) : (
                    <ThemedButton
                      data-element-id="user-security-set-up-button"
                      disabled={!isMissing6}
                      onClick={() =>
                        handleUpdateState(isMissing7 ? "choose" : "setup")
                      }
                    >
                      <Trans id="TqD3H5" /* Set up 2FA */ />
                    </ThemedButton>
                  )}
                </WrappingRow>
              </div>
            ) : (
              <Stack
                data-element-id="account-security-loading"
                role="status"
                aria-label={_({
                  id: "GMRbKz" /* Loading security settings */,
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
        {activeView === "choose" ? (
          <MfaMethodChooser
            passkeyDomain={passkeyDomain}
            onCancel={() => handleUpdateState("overview")}
            onChoose={(event) =>
              handleUpdateState(event === "passkey" ? "firstPasskey" : "setup")
            }
          />
        ) : null}
        {activeView === "setup" || activeView === "addAuthenticator" ? (
          <MfaRecoveryCodesSetupPanel
            isSecondFactor={activeView === "addAuthenticator"}
            needsProof={activeView === "addAuthenticator" && isMissing4}
            canUsePasskeyProof={e$2}
            onCancel={() => {
              handleUpdateState("overview");
              e_2();
            }}
            onConfirmingChange={
              activeView === "setup" ? handleConfirmingChange : undefined
            }
            onConfirmed={({ recoveryCodes, entryName }) => {
              if (recoveryCodes)
                handleReleasePending({
                  codes: recoveryCodes,
                  name: entryName,
                });
              else {
                releasePending(userID);
                setFlag2(false);
                handleRefreshStatus({
                  message: _({
                    id: "EkBBhW" /* Authenticator app added. */,
                  }),
                });
              }
            }}
          />
        ) : null}
        {activeView === "firstPasskey" ? (
          <MfaProofForm
            isFirstFactor={true}
            domain={passkeyDomain}
            needsCode={false}
            onBusyChange={handleBusyChange}
            onConfirmingChange={handleConfirmingChange}
            onCancel={() => {
              handleUpdateState("overview");
              e_2();
            }}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes)
                handleReleasePending({
                  codes: recoveryCodes,
                  name: null,
                });
              else {
                releasePending(userID);
                setFlag2(false);
                handleRefreshStatus({
                  message: _({
                    id: "vX10em" /* Passkey added. */,
                  }),
                });
              }
            }}
          />
        ) : null}
        {activeView === "addPasskey" ? (
          <MfaProofForm
            needsCode={!json?.canChangePasskeysWithoutCode}
            hasAuthenticator={hasAuthenticator}
            canUsePasskeyProof={e$2}
            onBusyChange={handleBusyChange}
            onCancel={() => handleUpdateState("overview")}
            onAdded={({ recoveryCodes }) => {
              if (recoveryCodes) {
                requestIDRef.current = nextRequestID();
                handleReleasePending({
                  codes: recoveryCodes,
                  name: null,
                });
                return;
              }
              handleRefreshStatus({
                message: _({
                  id: "vX10em" /* Passkey added. */,
                }),
              });
            }}
          />
        ) : null}
        {activeView === "renamePasskey" && passkey ? (
          <div data-element-id="user-security-rename-passkey-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                <Trans id="0pUIUu" /* Rename passkey */ />
              </DialogSectionHeading>
            </Stack>
            <UserSecurityPasskeyNameFormView
              initialName={passkey.name}
              submitLabel={_({
                id: "Acf6vF" /* Save name */,
              })}
              cancelLabel={_({
                id: "dEgA5A" /* Cancel */,
              })}
              loading={loading}
              error={error}
              onSubmit={handleRefreshStatus2}
              onCancel={() => handleUpdateState("overview")}
            />
          </div>
        ) : null}
        {activeView === "removePasskey" && passkey ? (
          <div data-element-id="user-security-remove-passkey-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading className="break-words">
                <Trans
                  id="wQUy6Y"
                  /* Remove "{0}"? */ values={{
                    0: passkey.name,
                  }}
                />
              </DialogSectionHeading>
              <MutedText as="p">
                <Trans
                  id="AqVzP6" /* You won't be able to log in with this passkey. Your other two-factor methods keep working. */
                />
              </MutedText>
            </Stack>
            {needsProof ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-passkey-code-form"
                submitLabel={_({
                  id: "IGepJ3" /* Remove passkey */,
                })}
                submitTheme="red"
                hasAuthenticator={hasAuthenticator}
                canUsePasskey={e$2}
                onSubmit={handleMfaProofCancelButtonSubmit}
                onCancel={() => handleUpdateState("overview")}
                loading={loading}
                error={error}
                key={String(e$2)}
              />
            ) : (
              <Column gap="3">
                {error ? (
                  <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
                    <Stack minZero grow>
                      {error}
                    </Stack>
                  </WarningAlert>
                ) : null}
                <Row
                  className="flex-col-reverse"
                  gap="2"
                  responsiveRow
                  extraClassName="sm:justify-end"
                  align="none"
                >
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => handleUpdateState("overview")}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-passkey-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => handleMfaProofCancelButtonSubmit()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="IGepJ3" /* Remove passkey */ />
                  </ThemedButton>
                </Row>
              </Column>
            )}
          </div>
        ) : null}
        {activeView === "removeAuthenticator" ? (
          <div data-element-id="user-security-remove-authenticator-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                <Trans id="6cnTsp" /* Remove the authenticator app? */ />
              </DialogSectionHeading>
              <MutedText as="p">
                <Trans
                  id="hHcHgR" /* You won't be able to log in with codes from it. Your passkeys and recovery codes keep work... */
                />
              </MutedText>
            </Stack>
            {needsProof ? (
              <MfaProofCancelButtonView
                data-element-id="user-security-remove-authenticator-proof-form"
                submitLabel={_({
                  id: "OH33zi" /* Remove authenticator app */,
                })}
                submitTheme="red"
                hasAuthenticator={true}
                canUsePasskey={e$2}
                onSubmit={handleMfaProofCancelButtonSubmit2}
                onCancel={() => handleUpdateState("overview")}
                loading={loading}
                error={error}
                key={String(e$2)}
              />
            ) : (
              <Column gap="3">
                {error ? (
                  <WarningAlert className={joinClassNames(ERROR_NOTICE_CLASS)}>
                    <Stack minZero grow>
                      {error}
                    </Stack>
                  </WarningAlert>
                ) : null}
                <Row
                  className="flex-col-reverse"
                  gap="2"
                  responsiveRow
                  extraClassName="sm:justify-end"
                  align="none"
                >
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-cancel-button"
                    theme="light-slate"
                    disabled={loading}
                    onClick={() => handleUpdateState("overview")}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </ThemedButton>
                  <ThemedButton
                    data-element-id="user-security-remove-authenticator-confirm-button"
                    theme="red"
                    disabled={loading}
                    onClick={() => handleMfaProofCancelButtonSubmit2()}
                  >
                    {loading ? <LoadingSpinner /> : null}
                    <Trans id="OH33zi" /* Remove authenticator app */ />
                  </ThemedButton>
                </Row>
              </Column>
            )}
          </div>
        ) : null}
        {matches3 && codes && matches4 ? (
          <MfaRecoveryCodesPanel
            codes={codes}
            entryName={entryName}
            finishing={finishing}
            onDone={onDone}
          />
        ) : null}
        {activeView === "newCodes" || activeView === "disable" ? (
          <div data-element-id="user-security-verify-panel">
            <Stack space="0.5" mb="4">
              <DialogSectionHeading>
                {activeView === "newCodes" ? (
                  <Trans id="xMp41t" /* Get new codes */ />
                ) : (
                  <Trans
                    id="bHPcbJ" /* Turn off two-factor authentication? */
                  />
                )}
              </DialogSectionHeading>
              <MutedText as="p">
                {activeView === "newCodes" ? (
                  <Trans
                    id="lJI2af" /* Your current recovery codes stop working as soon as you get new ones. */
                  />
                ) : (
                  <Trans
                    id="eMF4JZ" /* TypingMind will stop asking for a second step when you log in. Your two-factor methods and... */
                  />
                )}
              </MutedText>
            </Stack>
            {activeView === "newCodes" && json?.canGetNewCodesWithoutCode ? (
              <WrappingRow justify="end" gap="3">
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
                  onClick={() => handleUpdateState("overview")}
                >
                  <Trans id="dEgA5A" /* Cancel */ />
                </ThemedButton>
                <ThemedButton
                  data-element-id="user-security-new-codes-confirm-button"
                  disabled={loading || !isMissing6}
                  onClick={() =>
                    handleForEach({
                      confirmRotation: true,
                    })
                  }
                >
                  {loading ? <LoadingSpinner /> : null}
                  <Trans id="xMp41t" /* Get new codes */ />
                </ThemedButton>
              </WrappingRow>
            ) : (
              <MfaProofCancelButtonView
                data-element-id="user-security-verify-form"
                submitLabel={
                  activeView === "newCodes"
                    ? _({
                        id: "xMp41t" /* Get new codes */,
                      })
                    : _({
                        id: "hY1AcQ" /* Turn off 2FA */,
                      })
                }
                submitTheme={activeView === "newCodes" ? "blue" : "red"}
                onSubmit={
                  activeView === "newCodes" ? handleForEach : submitSecurityForm
                }
                hasAuthenticator={hasAuthenticator}
                canUsePasskey={e$2}
                unavailableMessage={
                  canUsePasskeysHere
                    ? _({
                        id: "DlIYAK" /* Your passkey doesn't work at this web address. To turn off 2FA, open your workspace at {pa... */,
                        values: {
                          passkeyDomains,
                        },
                      })
                    : _({
                        id: "fYHT1Q" /* Passkeys don't work in this browser or app. To turn off 2FA, open your workspace at {passk... */,
                        values: {
                          passkeyDomains,
                        },
                      })
                }
                allowRecoveryCode={activeView === "newCodes"}
                onCancel={() => handleUpdateState("overview")}
                loading={loading}
                disabled={activeView === "newCodes" && !isMissing6}
                error={error}
                key={proofKey}
              />
            )}
          </div>
        ) : null}
      </Stack>
      <div ref={divRef2} aria-hidden="true" />
    </section>
  );
}
