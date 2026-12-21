import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { LoadingSpinnerApi as LoadingSpinnerApiImport } from "../icons/LoadingSpinner.jsx";
import * as React from "react";
import {
  MUTED_TEXT_CLASS,
  DISABLED_FIELDS_CLASS,
  LINK_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { LocalState } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
import { getIndividualAppUrl } from "../state/RuntimeEnvironment.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { handleKeyAsNewDevice, capitalize } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
var LoadingSpinnerApi = LoadingSpinnerApiImport;
let useLicenseKey = LocalState("useLicenseKey");
let u = {
  id: "fWsBTs",
};
import { UnlinkDeviceButtonView } from "./LinkedDeviceManagementParts/UnlinkDeviceButtonView.jsx";
let useLicenseKey2 = LocalState("useLicenseKey");
let y = {
  id: "fWsBTs",
};
let w = ["standard", "extended"];
function LinkedDeviceManagement({
  licenseError,
  verifyLicenseKey,
  licensePayload,
  onLicenseKeyActivated,
  onActivated,
  onBuyOrUpgrade,
}) {
  let [licenseKey2, setLicenseKey2] = useLicenseKey2(""),
    [S, _] = React.useState(""),
    [L, A] = React.useState(false),
    [E, R] = React.useState(""),
    [T, I] = React.useState(true),
    { i18n } = useLingui(),
    B = useChatRuntimeContext(),
    H =
      !B.serverHostConfig?.requireLicenseKey &&
      w.includes(licensePayload?.payload?.plan),
    M = B.serverHostConfig?.licenseServerConfig?.manageLink,
    D = M || `${getIndividualAppUrl()}/license-manager`,
    U =
      B.serverHostConfig?.licenseServerConfig?.recoverLink ||
      `${getIndividualAppUrl()}/license-manager`,
    z = !!B.serverHostConfig?.licenseServerConfig,
    W = !!M && D !== U,
    G = React.useRef();
  MountEffectHook(() => {
    licenseKey2 || getAppStorage().del("INSTANCE_ID");
  });
  MountEffectHook(() => {
    licenseKey2 ? I(true) : I(false);
  });
  MountEffectHook(() => {
    R("");
    licenseKey2 ? I(true) : I(false);
    _("");
    setTimeout(() => {
      G.current?.focus();
    }, 700);
  });
  React.useEffect(() => {
    _(licenseKey2);
  }, [licenseKey2]);
  let q = async () => {
    if ("" === S) {
      setLicenseKey2("");
      onActivated?.();
      return;
    }
    try {
      A(true);
      R("");
      let e = (e) => (e || "").trim().toUpperCase(),
        l = e(S) !== e(licenseKey2),
        i = await handleKeyAsNewDevice({
          key: S,
          asNewDevice: l,
        });
      if (i.status >= 500) {
        await i.text();
        R(
          CoreI18n._({
            id: "0O2epA",
          }),
        );
        A(false);
        return;
      }
      if (i.status >= 400) {
        let e = await i.json();
        if (e.deviceUnlinked) {
          e.userMessage
            ? R(
                handleI18nMessage({
                  i18n,
                  message: e.userMessage,
                }),
              )
            : R(
                CoreI18n._({
                  id: "XvQUAU",
                }),
              );
          l || (await verifyLicenseKey(licenseKey2));
          A(false);
          return;
        }
        if (e.limitReached) {
          R(
            <div className="text-start flex flex-col gap-2">
              <div>
                <Trans id="cTdBYz" />
              </div>
              <div>
                <div>
                  <Trans
                    id="XNLbke"
                    values={{
                      0: e.activationLimit,
                    }}
                  />
                </div>
                <div>
                  <Trans
                    id="gj6qzs"
                    values={{
                      0: e.activationUsage,
                    }}
                  />
                </div>
              </div>
              <div>
                <a
                  data-element-id="settings-license-unlink-devices-link"
                  href={`${getIndividualAppUrl()}/license-manager`}
                  target="_blank"
                  className="font-semibold underline"
                >
                  <Trans id="r0TY50" />
                </a>
              </div>
              <div>
                <Trans id="yrJwaG" />{" "}
              </div>
              <div>
                <a
                  data-element-id="settings-license-faq-link"
                  className="underline"
                  href="https://www.typingmind.com/faqs"
                >
                  <Trans id="vXqHoZ" />
                </a>
              </div>
            </div>,
          );
          A(false);
          return;
        }
        R(
          handleI18nMessage({
            i18n,
            message: e.userMessage,
          }) || i18n._(y),
        );
        A(false);
        return;
      }
      if (!i.ok) {
        R(i18n._(y));
        A(false);
        return;
      }
      let r = await i.json();
      r.instanceID && (await getAppStorage().set("INSTANCE_ID", r.instanceID));
      await verifyLicenseKey(S);
      setLicenseKey2(S);
      I(true);
      onActivated?.();
      onLicenseKeyActivated?.();
    } catch (error) {
      console.error(error);
      R(i18n._(y));
    }
    A(false);
  };
  return (
    <div className="max-w-lg">
      {T ? null : (
        <p className={`mt-0.5 ${MUTED_TEXT_CLASS}`}>
          <Trans id="sevoZH" />
        </p>
      )}
      {licenseError ? (
        <div
          className="mt-4 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          {licenseError.limitReached ? (
            <div>
              <Trans
                id="oMJetb"
                components={{
                  0: <br />,
                  1: (
                    <a
                      data-element-id="settings-license-limit-manager-link"
                      href={D}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline"
                    />
                  ),
                }}
              />
            </div>
          ) : licenseError.deviceUnlinked && licenseError.userMessage ? (
            <div>
              {handleI18nMessage({
                i18n,
                message: licenseError.userMessage,
              })}
            </div>
          ) : licenseError.deviceUnlinked ? (
            <div>
              <Trans id="6QICdW" />
            </div>
          ) : licenseError.userMessage ? (
            <div>
              {handleI18nMessage({
                i18n,
                message: licenseError.userMessage,
              })}
            </div>
          ) : null}
        </div>
      ) : null}
      <div className={`mt-4 ${DISABLED_FIELDS_CLASS}`}>
        {T ? (
          <div className="flex items-center gap-3 h-11 px-4 rounded-xl bg-slate-100 dark:bg-white/10 text-base text-slate-900 dark:text-white">
            <span className="grow truncate">
              ••••••••••••{licenseKey2.slice(-4)}
            </span>
            <button
              data-element-id="settings-license-change-key-button"
              onClick={() => {
                I(false);
                _("");
                setTimeout(() => {
                  G.current?.focus();
                }, 100);
              }}
              className={LINK_BUTTON_CLASS}
            >
              <Trans id="D0qSd_" />
            </button>
          </div>
        ) : (
          <StyledTextInput
            data-element-id="settings-license-key-input"
            ref={G}
            disabled={L}
            aria-label={CoreI18n._({
              id: "x2eJEV",
            })}
            placeholder={CoreI18n._({
              id: "j_jUA8",
            })}
            value={S}
            onChange={(e) => _(e.target.value)}
            onKeyDown={(e) => {
              if ("Enter" === e.key) {
                if (!(S && S.startsWith("sk-"))) {
                  e.preventDefault();
                  q();
                }
              }
            }}
          />
        )}
      </div>
      {T && licenseKey2 && !z ? (
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          <a
            data-element-id="settings-license-replace-key-link"
            className={LINK_BUTTON_CLASS}
            href={`${getIndividualAppUrl()}/license-manager`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Trans id="RoIeT5" />
          </a>
        </p>
      ) : null}
      {E ? (
        <div
          className="mt-1.5 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          {E}
        </div>
      ) : null}
      {S && S.startsWith("sk-") ? (
        <p
          className="mt-1.5 text-sm text-red-600 dark:text-red-400"
          role="alert"
        >
          <Trans id="vVD6Dy" />
        </p>
      ) : null}
      {T ? null : (
        <ReactJsxRuntime.Fragment>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            <Trans
              id="OQp4Du"
              components={{
                0: (
                  <button
                    data-element-id="settings-license-buy-inline-button"
                    onClick={() => {
                      onBuyOrUpgrade?.();
                    }}
                    className={LINK_BUTTON_CLASS}
                  />
                ),
              }}
            />
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            <Trans id="4TQrIR" />{" "}
            <a
              data-element-id="settings-license-recover-link"
              className={LINK_BUTTON_CLASS}
              href={U}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Trans id="XiyT-i" />
            </a>
          </p>
          <div className="mt-6 flex justify-center">
            <ThemedButton
              data-element-id="settings-license-activate-button"
              size="compact"
              disabled={L || !S || (S && S.startsWith("sk-"))}
              onClick={q}
            >
              {L ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="FeBqGm" />
              </span>
            </ThemedButton>
          </div>
        </ReactJsxRuntime.Fragment>
      )}
      {licensePayload ? (
        <div className="mt-4 text-sm text-slate-600 dark:text-slate-400">
          <Trans
            id="2LLYJB"
            values={{
              0: capitalize(licensePayload?.payload?.plan || "?"),
            }}
            components={{
              0: <b className="font-semibold text-slate-900 dark:text-white" />,
            }}
          />
        </div>
      ) : null}
      <div>
        {T || W ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {T ? (
              <ThemedButton
                data-element-id="settings-license-buy-button"
                theme="slate"
                size="compact"
                className="flex-1 whitespace-nowrap"
                onClick={() => {
                  onBuyOrUpgrade?.();
                }}
              >
                <span>{H ? <Trans id="BPeRNf" /> : <Trans id="FfwaxB" />}</span>
              </ThemedButton>
            ) : null}
            <ThemedButton
              as="a"
              data-element-id="settings-license-manage-link"
              theme="light-slate"
              size="compact"
              className="flex-1 whitespace-nowrap"
              target="_blank"
              rel="noopener noreferrer"
              href={D}
            >
              <span>
                <Trans id="Lmb4Pc" />
              </span>
            </ThemedButton>
          </div>
        ) : null}
        <div>
          <UnlinkDeviceButtonView />
        </div>
      </div>
    </div>
  );
}
export { useLicenseKey, u, LoadingSpinnerApi };
export { LinkedDeviceManagement };
