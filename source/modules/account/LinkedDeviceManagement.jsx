import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import {
  MUTED_TEXT_CLASS,
  DISABLED_FIELDS_CLASS,
  LINK_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
import { getIndividualAppUrl } from "../state/RuntimeEnvironment.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { handleKeyAsNewDevice, capitalize } from "../ChatUtilities.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
let useLicenseKey = createPersistedState("useLicenseKey");
let messageFWsBTs = {
  id: "fWsBTs",
};
import { UnlinkDeviceButtonView } from "./LinkedDeviceManagementParts/UnlinkDeviceButtonView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { RedFieldError } from "../components/common/RedFieldError.jsx";
let useLicenseKey2 = createPersistedState("useLicenseKey");
let messageFWsBTs2 = {
  id: "fWsBTs",
};
let items = ["standard", "extended"];
function LinkedDeviceManagement({
  licenseError,
  verifyLicenseKey,
  licensePayload,
  onLicenseKeyActivated,
  onActivated,
  onBuyOrUpgrade,
}) {
  let [licenseKey2, setLicenseKey2] = useLicenseKey2(""),
    [value, setValue] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [text, setText] = React.useState(""),
    [flag, setFlag] = React.useState(true),
    { i18n } = useLingui(),
    chatRuntimeContext = useChatRuntimeContext(),
    isMissing =
      !chatRuntimeContext.serverHostConfig?.requireLicenseKey &&
      items.includes(licensePayload?.payload?.plan),
    manageLink =
      chatRuntimeContext.serverHostConfig?.licenseServerConfig?.manageLink,
    href = manageLink || `${getIndividualAppUrl()}/license-manager`,
    recoverLink =
      chatRuntimeContext.serverHostConfig?.licenseServerConfig?.recoverLink ||
      `${getIndividualAppUrl()}/license-manager`,
    isMissing2 = !!chatRuntimeContext.serverHostConfig?.licenseServerConfig,
    isMissing3 = !!manageLink && href !== recoverLink,
    ref = React.useRef();
  useMountEffect(() => {
    licenseKey2 || getAppStorage().del("INSTANCE_ID");
  });
  useMountEffect(() => {
    licenseKey2 ? setFlag(true) : setFlag(false);
  });
  useMountEffect(() => {
    setText("");
    licenseKey2 ? setFlag(true) : setFlag(false);
    setValue("");
    setTimeout(() => {
      ref.current?.focus();
    }, 700);
  });
  React.useEffect(() => {
    setValue(licenseKey2);
  }, [licenseKey2]);
  let handleClick = async () => {
    if (value === "") {
      setLicenseKey2("");
      onActivated?.();
      return;
    }
    try {
      setIsDisabled(true);
      setText("");
      let callback = (value2) => (value2 || "").trim().toUpperCase(),
        matches = callback(value) !== callback(licenseKey2),
        handleKeyAsNewDeviceResult = await handleKeyAsNewDevice({
          key: value,
          asNewDevice: matches,
        });
      if (handleKeyAsNewDeviceResult.status >= 500) {
        await handleKeyAsNewDeviceResult.text();
        setText(
          CoreI18n._({
            id: "0O2epA",
          }),
        );
        setIsDisabled(false);
        return;
      }
      if (handleKeyAsNewDeviceResult.status >= 400) {
        let data = await handleKeyAsNewDeviceResult.json();
        if (data.deviceUnlinked) {
          data.userMessage
            ? setText(
                handleI18nMessage({
                  i18n,
                  message: data.userMessage,
                }),
              )
            : setText(
                CoreI18n._({
                  id: "XvQUAU",
                }),
              );
          matches || (await verifyLicenseKey(licenseKey2));
          setIsDisabled(false);
          return;
        }
        if (data.limitReached) {
          setText(
            <Column textAlign="start" gap="2">
              <div>
                <Trans id="cTdBYz" />
              </div>
              <div>
                <div>
                  <Trans
                    id="XNLbke"
                    values={{
                      0: data.activationLimit,
                    }}
                  />
                </div>
                <div>
                  <Trans
                    id="gj6qzs"
                    values={{
                      0: data.activationUsage,
                    }}
                  />
                </div>
              </div>
              <div>
                <TextLink
                  data-element-id="settings-license-unlink-devices-link"
                  href={`${getIndividualAppUrl()}/license-manager`}
                  target="_blank"
                  weight="semibold"
                  variant="underline"
                >
                  <Trans id="r0TY50" />
                </TextLink>
              </div>
              <div>
                <Trans id="yrJwaG" />{" "}
              </div>
              <div>
                <TextLink
                  data-element-id="settings-license-faq-link"
                  variant="underline"
                  href="https://www.typingmind.com/faqs"
                >
                  <Trans id="vXqHoZ" />
                </TextLink>
              </div>
            </Column>,
          );
          setIsDisabled(false);
          return;
        }
        setText(
          handleI18nMessage({
            i18n,
            message: data.userMessage,
          }) || i18n._(messageFWsBTs2),
        );
        setIsDisabled(false);
        return;
      }
      if (!handleKeyAsNewDeviceResult.ok) {
        setText(i18n._(messageFWsBTs2));
        setIsDisabled(false);
        return;
      }
      let data2 = await handleKeyAsNewDeviceResult.json();
      data2.instanceID &&
        (await getAppStorage().set("INSTANCE_ID", data2.instanceID));
      await verifyLicenseKey(value);
      setLicenseKey2(value);
      setFlag(true);
      onActivated?.();
      onLicenseKeyActivated?.();
    } catch (error) {
      console.error(error);
      setText(i18n._(messageFWsBTs2));
    }
    setIsDisabled(false);
  };
  return (
    <div className="max-w-lg">
      {flag ? null : (
        <Paragraph mt="0.5" className={`${MUTED_TEXT_CLASS}`}>
          <Trans id="sevoZH" />
        </Paragraph>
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
                    <TextLink
                      data-element-id="settings-license-limit-manager-link"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      weight="semibold"
                      variant="underline"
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
      <Stack mt="4" className={`${DISABLED_FIELDS_CLASS}`}>
        {flag ? (
          <div className="flex items-center gap-3 h-11 px-4 rounded-xl bg-slate-100 dark:bg-white/10 text-base text-slate-900 dark:text-white">
            <Text className="grow" truncate>
              ••••••••••••{licenseKey2.slice(-4)}
            </Text>
            <TextLinkButton
              data-element-id="settings-license-change-key-button"
              onClick={() => {
                setFlag(false);
                setValue("");
                setTimeout(() => {
                  ref.current?.focus();
                }, 100);
              }}
            >
              <Trans id="D0qSd_" />
            </TextLinkButton>
          </div>
        ) : (
          <StyledTextInput
            data-element-id="settings-license-key-input"
            ref={ref}
            disabled={isDisabled}
            aria-label={CoreI18n._({
              id: "x2eJEV",
            })}
            placeholder={CoreI18n._({
              id: "j_jUA8",
            })}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                if (!(value && value.startsWith("sk-"))) {
                  event.preventDefault();
                  handleClick();
                }
              }
            }}
          />
        )}
      </Stack>
      {flag && licenseKey2 && !isMissing2 ? (
        <Paragraph mt="1.5" scale="sm" tone="body">
          <a
            data-element-id="settings-license-replace-key-link"
            className={LINK_BUTTON_CLASS}
            href={`${getIndividualAppUrl()}/license-manager`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Trans id="RoIeT5" />
          </a>
        </Paragraph>
      ) : null}
      {text ? <RedFieldError role="alert">{text}</RedFieldError> : null}
      {value && value.startsWith("sk-") ? (
        <Paragraph mt="1.5" scale="sm" tone="danger" role="alert">
          <Trans id="vVD6Dy" />
        </Paragraph>
      ) : null}
      {flag ? null : (
        <>
          <Paragraph mt="4" scale="sm" tone="body">
            <Trans
              id="OQp4Du"
              components={{
                0: (
                  <TextLinkButton
                    data-element-id="settings-license-buy-inline-button"
                    onClick={() => {
                      onBuyOrUpgrade?.();
                    }}
                  />
                ),
              }}
            />
          </Paragraph>
          <Paragraph mt="1" scale="sm" tone="body">
            <Trans id="4TQrIR" />{" "}
            <a
              data-element-id="settings-license-recover-link"
              className={LINK_BUTTON_CLASS}
              href={recoverLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Trans id="XiyT-i" />
            </a>
          </Paragraph>
          <Row mt="6" justify="center" align="none">
            <ThemedButton
              data-element-id="settings-license-activate-button"
              size="compact"
              disabled={
                isDisabled || !value || (value && value.startsWith("sk-"))
              }
              onClick={handleClick}
            >
              {isDisabled ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="FeBqGm" />
              </span>
            </ThemedButton>
          </Row>
        </>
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
        {flag || isMissing3 ? (
          <WrappingRow mt="4" gap="2">
            {flag ? (
              <ThemedButton
                data-element-id="settings-license-buy-button"
                theme="slate"
                size="compact"
                className="flex-1 whitespace-nowrap"
                onClick={() => {
                  onBuyOrUpgrade?.();
                }}
              >
                <span>
                  {isMissing ? <Trans id="BPeRNf" /> : <Trans id="FfwaxB" />}
                </span>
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
              href={href}
            >
              <span>
                <Trans id="Lmb4Pc" />
              </span>
            </ThemedButton>
          </WrappingRow>
        ) : null}
        <div>
          <UnlinkDeviceButtonView />
        </div>
      </div>
    </div>
  );
}
export { useLicenseKey, messageFWsBTs };
export { LinkedDeviceManagement };
