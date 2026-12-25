import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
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
const useLicenseKey = createPersistedState("useLicenseKey");
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
import { UnlinkDeviceButton } from "./LinkedDeviceManagementParts/UnlinkDeviceButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { RedFieldError } from "../components/common/RedFieldError.jsx";
import { Box } from "../components/ui/Box.jsx";
const useLicenseKey2 = createPersistedState("useLicenseKey");
const messageFWsBTs2 = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
const items = ["standard", "extended"];
function LinkedDeviceManagement({
  licenseError,
  verifyLicenseKey,
  licensePayload,
  onLicenseKeyActivated,
  onActivated,
  onBuyOrUpgrade,
}) {
  const [licenseKey2, setLicenseKey] = useLicenseKey2("");
  const [licenseKey, setValue] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [text, setText] = useState("");
  const [showThemedButton, setShowThemedButton] = useState(true);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const isMissing =
    !chatRuntimeContext.serverHostConfig?.requireLicenseKey &&
    items.includes(licensePayload?.payload?.plan);
  const manageLink =
    chatRuntimeContext.serverHostConfig?.licenseServerConfig?.manageLink;
  const href = manageLink || `${getIndividualAppUrl()}/license-manager`;
  const recoverLink =
    chatRuntimeContext.serverHostConfig?.licenseServerConfig?.recoverLink ||
    `${getIndividualAppUrl()}/license-manager`;
  const isMissing2 = !!chatRuntimeContext.serverHostConfig?.licenseServerConfig;
  const isMissing3 = !!manageLink && href !== recoverLink;
  const styledTextInputRef = useRef();
  useMountEffect(() => {
    if (!licenseKey2) {
      getAppStorage().del("INSTANCE_ID");
    }
  });
  useMountEffect(() => {
    if (licenseKey2) {
      setShowThemedButton(true);
    } else {
      setShowThemedButton(false);
    }
  });
  useMountEffect(() => {
    setText("");
    if (licenseKey2) {
      setShowThemedButton(true);
    } else {
      setShowThemedButton(false);
    }
    setValue("");
    setTimeout(() => {
      styledTextInputRef.current?.focus();
    }, 700);
  });
  useEffect(() => {
    setValue(licenseKey2);
  }, [licenseKey2]);
  const handleClick = async () => {
    if (licenseKey === "") {
      setLicenseKey("");
      onActivated?.();
      return;
    }
    try {
      setIsDisabled(true);
      setText("");
      const handleToUpperCase = (licenseKey) =>
        (licenseKey || "").trim().toUpperCase();
      const matches =
        handleToUpperCase(licenseKey) !== handleToUpperCase(licenseKey2);
      const handleKeyAsNewDeviceResult = await handleKeyAsNewDevice({
        key: licenseKey,
        asNewDevice: matches,
      });
      if (handleKeyAsNewDeviceResult.status >= 500) {
        await handleKeyAsNewDeviceResult.text();
        setText(
          CoreI18n._({
            id: "0O2epA" /* Could not connect to License Server. Please try again later. */,
          }),
        );
        setIsDisabled(false);
        return;
      }
      if (handleKeyAsNewDeviceResult.status >= 400) {
        const responseData = await handleKeyAsNewDeviceResult.json();
        if (responseData.deviceUnlinked) {
          if (responseData.userMessage) {
            setText(
              handleI18nMessage({
                i18n,
                message: responseData.userMessage,
              }),
            );
          } else {
            setText(
              CoreI18n._({
                id: "XvQUAU" /* This device is currently linked with an existing license key. Please unlink it first befor... */,
              }),
            );
          }
          if (!matches) {
            await verifyLicenseKey(licenseKey2);
          }
          setIsDisabled(false);
          return;
        }
        if (responseData.limitReached) {
          setText(
            <Column textAlign="start" gap="2">
              <div>
                <Trans
                  id="cTdBYz" /* This license key is valid but it has reached the maximum number of activated devices. */
                />
              </div>
              <div>
                <div>
                  <Trans
                    id="XNLbke"
                    /* Maximum Devices Allowed: {0} */ values={{
                      0: responseData.activationLimit,
                    }}
                  />
                </div>
                <div>
                  <Trans
                    id="gj6qzs"
                    /* Activated Devices: {0} */ values={{
                      0: responseData.activationUsage,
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
                  <Trans id="r0TY50" /* Sign out old devices */ />
                </TextLink>
              </div>
              <div>
                <Trans
                  id="yrJwaG" /* If you have previously activated this license key on other devices, sign out of them in th... */
                />{" "}
              </div>
              <div>
                <TextLink
                  data-element-id="settings-license-faq-link"
                  variant="underline"
                  href="https://www.typingmind.com/faqs"
                >
                  <Trans
                    id="vXqHoZ" /* → See FAQs for more information on device limits. */
                  />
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
            message: responseData.userMessage,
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
      const responseData = await handleKeyAsNewDeviceResult.json();
      if (responseData.instanceID) {
        await getAppStorage().set("INSTANCE_ID", responseData.instanceID);
      }
      await verifyLicenseKey(licenseKey);
      setLicenseKey(licenseKey);
      setShowThemedButton(true);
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
      {showThemedButton ? null : (
        <Paragraph mt="0.5" className={`${MUTED_TEXT_CLASS}`}>
          <Trans
            id="sevoZH" /* Enter your license key to unlock all premium features. */
          />
        </Paragraph>
      )}
      {licenseError ? (
        <Box tone="danger" textSize="sm" mt="4" role="alert">
          {licenseError.limitReached ? (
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
          ) : licenseError.deviceUnlinked && licenseError.userMessage ? (
            <div>
              {handleI18nMessage({
                i18n,
                message: licenseError.userMessage,
              })}
            </div>
          ) : licenseError.deviceUnlinked ? (
            <div>
              <Trans
                id="6QICdW" /* This device has been unlinked from your license key. Please enter your license key again t... */
              />
            </div>
          ) : licenseError.userMessage ? (
            <div>
              {handleI18nMessage({
                i18n,
                message: licenseError.userMessage,
              })}
            </div>
          ) : null}
        </Box>
      ) : null}
      <Stack mt="4" className={`${DISABLED_FIELDS_CLASS}`}>
        {showThemedButton ? (
          <Stack
            tone="strong"
            fill="slate"
            layout="row"
            align="center"
            gap="3"
            rounded="xl"
            textSize="base"
            px="4"
            h="11"
          >
            <Text growToFill truncate>
              ••••••••••••{licenseKey2.slice(-4)}
            </Text>
            <TextLinkButton
              data-element-id="settings-license-change-key-button"
              onClick={() => {
                setShowThemedButton(false);
                setValue("");
                setTimeout(() => {
                  styledTextInputRef.current?.focus();
                }, 100);
              }}
            >
              <Trans id="D0qSd_" /* Change key */ />
            </TextLinkButton>
          </Stack>
        ) : (
          <StyledTextInput
            data-element-id="settings-license-key-input"
            ref={styledTextInputRef}
            disabled={isDisabled}
            aria-label={CoreI18n._({
              id: "x2eJEV" /* License key */,
            })}
            placeholder={CoreI18n._({
              id: "j_jUA8" /* Enter your license key here */,
            })}
            value={licenseKey}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                !(licenseKey && licenseKey.startsWith("sk-"))
              ) {
                event.preventDefault();
                handleClick();
              }
            }}
          />
        )}
      </Stack>
      {showThemedButton && licenseKey2 && !isMissing2 ? (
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
      {text ? <RedFieldError role="alert">{text}</RedFieldError> : null}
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
              disabled={
                isDisabled ||
                !licenseKey ||
                (licenseKey && licenseKey.startsWith("sk-"))
              }
              onClick={handleClick}
            >
              {isDisabled ? (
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
        {showThemedButton || isMissing3 ? (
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
export { useLicenseKey, messageFWsBTs };
export { LinkedDeviceManagement };
