import { MaximumDevicesError } from "./MaximumDevicesError.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import {
  MUTED_TEXT_CLASS,
  DISABLED_FIELDS_CLASS,
  LINK_BUTTON_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { getAppStorage } from "../../services/storage/Storage.js";
import { getIndividualAppUrl } from "../../services/browser/RuntimeEnvironment.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { requestLicenseActivation } from "./license.js";
import { capitalize } from "../chat/conversation/messageText.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { UnlinkDeviceButton } from "./UnlinkDeviceButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RedFieldError } from "./ui/RedFieldError.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { DeviceKeyRow } from "./DeviceKeyRow.jsx";
import { useLicenseKey } from "./accountPreferences.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

const items = ["standard", "extended"];
function LicenseErrorMessage({ licenseError, href, i18n }) {
  if (licenseError.limitReached)
    return (
      <div>
        <Trans
          id="oMJetb"
          /* Your license key is being used on more devices than its limit allows. Please unlink other... */ components={{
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
    );
  if (licenseError.deviceUnlinked && licenseError.userMessage)
    return (
      <div>
        {handleI18nMessage({
          i18n,
          message: licenseError.userMessage,
        })}
      </div>
    );
  if (licenseError.deviceUnlinked)
    return (
      <div>
        <Trans
          id="6QICdW" /* This device has been unlinked from your license key. Please enter your license key again t... */
        />
      </div>
    );
  if (licenseError.userMessage)
    return (
      <div>
        {handleI18nMessage({
          i18n,
          message: licenseError.userMessage,
        })}
      </div>
    );
  return null;
}

export function LinkedDeviceManagement({
  licenseError,
  verifyLicenseKey,
  licensePayload,
  onLicenseKeyActivated,
  onActivated,
  onBuyOrUpgrade,
}) {
  const [savedLicenseKey, saveLicenseKey] = useLicenseKey("");
  const [licenseKey, setLicenseKey] = useState("");
  const [isActivating, setIsActivating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showThemedButton, setShowThemedButton] = useState(true);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const isMissing =
    !chatRuntimeContext.serverHostConfig?.requireLicenseKey &&
    items.includes(licensePayload?.payload?.plan);
  const manageLink = chatRuntimeContext.serverHostConfig?.licenseServerConfig?.manageLink;
  const href = manageLink || `${getIndividualAppUrl()}/license-manager`;
  const recoverLink =
    chatRuntimeContext.serverHostConfig?.licenseServerConfig?.recoverLink ||
    `${getIndividualAppUrl()}/license-manager`;
  const hasLicenseServerConfig = !!chatRuntimeContext.serverHostConfig?.licenseServerConfig;
  const hasSeparateRecoverLink = !!manageLink && href !== recoverLink;
  const deviceNameInputRef = useRef();
  useMountEffect(() => {
    if (!savedLicenseKey) {
      getAppStorage().del("INSTANCE_ID");
    }
  });
  useMountEffect(() => {
    if (savedLicenseKey) {
      setShowThemedButton(true);
    } else {
      setShowThemedButton(false);
    }
  });
  useMountEffect(() => {
    setErrorMessage("");
    if (savedLicenseKey) {
      setShowThemedButton(true);
    } else {
      setShowThemedButton(false);
    }
    setLicenseKey("");
    setTimeout(() => {
      deviceNameInputRef.current?.focus();
    }, 700);
  });
  useEffect(() => {
    setLicenseKey(savedLicenseKey);
  }, [savedLicenseKey]);
  const activateLicenseKey = async () => {
    if (licenseKey === "") {
      saveLicenseKey("");
      onActivated?.();
      return;
    }
    try {
      setIsActivating(true);
      setErrorMessage("");
      const handleToUpperCase = (licenseKey) => (licenseKey || "").trim().toUpperCase();
      const isNewLicenseKey = handleToUpperCase(licenseKey) !== handleToUpperCase(savedLicenseKey);
      const keyAsNewDevice = await requestLicenseActivation({
        key: licenseKey,
        asNewDevice: isNewLicenseKey,
      });
      if (keyAsNewDevice.status >= 500) {
        await keyAsNewDevice.text();
        setErrorMessage(
          CoreI18n._({
            id: "0O2epA" /* Could not connect to License Server. Please try again later. */,
          }),
        );
        setIsActivating(false);
        return;
      }
      if (keyAsNewDevice.status >= 400) {
        const responseData = await keyAsNewDevice.json();
        if (responseData.deviceUnlinked) {
          if (responseData.userMessage) {
            setErrorMessage(
              handleI18nMessage({
                i18n,
                message: responseData.userMessage,
              }),
            );
          } else {
            setErrorMessage(
              CoreI18n._({
                id: "XvQUAU" /* This device is currently linked with an existing license key. Please unlink it first befor... */,
              }),
            );
          }
          if (!isNewLicenseKey) {
            await verifyLicenseKey(savedLicenseKey);
          }
          setIsActivating(false);
          return;
        }
        if (responseData.limitReached) {
          setErrorMessage(<MaximumDevicesError responseData={responseData} />);
          setIsActivating(false);
          return;
        }
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsActivating(false);
        return;
      }
      if (!keyAsNewDevice.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsActivating(false);
        return;
      }
      const responseData = await keyAsNewDevice.json();
      if (responseData.instanceID) {
        await getAppStorage().set("INSTANCE_ID", responseData.instanceID);
      }
      await verifyLicenseKey(licenseKey);
      saveLicenseKey(licenseKey);
      setShowThemedButton(true);
      onActivated?.();
      onLicenseKeyActivated?.();
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
    }
    setIsActivating(false);
  };
  return (
    <div className="max-w-lg">
      {showThemedButton ? null : (
        <Paragraph mt="0.5" className={`${MUTED_TEXT_CLASS}`}>
          <Trans id="sevoZH" /* Enter your license key to unlock all premium features. */ />
        </Paragraph>
      )}
      {licenseError ? (
        <Box tone="danger" textSize="sm" mt="4" role="alert">
          <LicenseErrorMessage licenseError={licenseError} href={href} i18n={i18n} />
        </Box>
      ) : null}
      <Stack mt="4" className={`${DISABLED_FIELDS_CLASS}`}>
        {showThemedButton ? (
          <DeviceKeyRow>
            <Text growToFill truncate>
              ••••••••••••{savedLicenseKey.slice(-4)}
            </Text>
            <TextLinkButton
              data-element-id="settings-license-change-key-button"
              onClick={() => {
                setShowThemedButton(false);
                setLicenseKey("");
                setTimeout(() => {
                  deviceNameInputRef.current?.focus();
                }, 100);
              }}
            >
              <Trans id="D0qSd_" /* Change key */ />
            </TextLinkButton>
          </DeviceKeyRow>
        ) : (
          <StyledTextInput
            data-element-id="settings-license-key-input"
            ref={deviceNameInputRef}
            disabled={isActivating}
            aria-label={CoreI18n._({
              id: "x2eJEV" /* License key */,
            })}
            placeholder={CoreI18n._({
              id: "j_jUA8" /* Enter your license key here */,
            })}
            value={licenseKey}
            onChange={(event) => setLicenseKey(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !(licenseKey && licenseKey.startsWith("sk-"))) {
                event.preventDefault();
                activateLicenseKey();
              }
            }}
          />
        )}
      </Stack>
      {showThemedButton && savedLicenseKey && !hasLicenseServerConfig ? (
        <Paragraph mt="1.5" scale="sm" tone="body">
          <a
            data-element-id="settings-license-replace-key-link"
            className={LINK_BUTTON_CLASS}
            href={`${getIndividualAppUrl()}/license-manager`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Trans id="RoIeT5" /* Replace a leaked key */ />
          </a>
        </Paragraph>
      ) : null}
      {errorMessage ? <RedFieldError role="alert">{errorMessage}</RedFieldError> : null}
      {licenseKey && licenseKey.startsWith("sk-") ? (
        <Paragraph mt="1.5" scale="sm" tone="danger" role="alert">
          <Trans
            id="vVD6Dy" /* That's not a license key. It looks like an OpenAI API Key, not a License Key. Please enter... */
          />
        </Paragraph>
      ) : null}
      {showThemedButton ? null : (
        <>
          <Paragraph mt="4" scale="sm" tone="body">
            <Trans
              id="OQp4Du"
              /* Don't have one? <0>Buy a license key</0> */ components={{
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
            <Trans id="4TQrIR" /* Lost your license key? */ />{" "}
            <a
              data-element-id="settings-license-recover-link"
              className={LINK_BUTTON_CLASS}
              href={recoverLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Trans id="XiyT-i" /* Recover license key */ />
            </a>
          </Paragraph>
          <Row mt="6" justify="center" align="none">
            <ThemedButton
              data-element-id="settings-license-activate-button"
              size="compact"
              disabled={isActivating || !licenseKey || (licenseKey && licenseKey.startsWith("sk-"))}
              onClick={activateLicenseKey}
            >
              {isActivating ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <CheckIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="FeBqGm" /* Activate license */ />
              </span>
            </ThemedButton>
          </Row>
        </>
      )}
      {licensePayload ? (
        <Box tone="body" textSize="sm" mt="4">
          <Trans
            id="2LLYJB"
            /* You are on the <0>{0}</0> plan */ values={{
              0: capitalize(licensePayload?.payload?.plan || "?"),
            }}
            components={{
              0: <b className="font-semibold text-slate-900 dark:text-white" />,
            }}
          />
        </Box>
      ) : null}
      <div>
        {showThemedButton || hasSeparateRecoverLink ? (
          <WrappingRow mt="4" gap="2">
            {showThemedButton ? (
              <ThemedButton
                data-element-id="settings-license-buy-button"
                theme="slate"
                size="compact"
                nowrap
                grow="equal"
                onClick={() => {
                  onBuyOrUpgrade?.();
                }}
              >
                <span>
                  {isMissing ? (
                    <Trans id="BPeRNf" /* Upgrade license */ />
                  ) : (
                    <Trans id="FfwaxB" /* Buy another license */ />
                  )}
                </span>
              </ThemedButton>
            ) : null}
            <ThemedButton
              as="a"
              data-element-id="settings-license-manage-link"
              theme="light-slate"
              size="compact"
              nowrap
              grow="equal"
              target="_blank"
              rel="noopener noreferrer"
              href={href}
            >
              <span>
                <Trans id="Lmb4Pc" /* Manage license */ />
              </span>
            </ThemedButton>
          </WrappingRow>
        ) : null}
        <div>
          <UnlinkDeviceButton />
        </div>
      </div>
    </div>
  );
}
