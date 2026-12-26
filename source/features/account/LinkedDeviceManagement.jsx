import { Text } from "../../shared/ui/Text.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { getAppStorage } from "../../services/storage/Storage.ts";
import { getIndividualAppUrl } from "../../services/browser/RuntimeEnvironment.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { capitalize } from "../chat/conversation/messageText.ts";
import { UnlinkDeviceButton } from "./UnlinkDeviceButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RedFieldError } from "./ui/RedFieldError.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { useLicenseKey } from "./accountPreferences.ts";

import { useLicenseActivation } from "./useLicenseActivation.jsx";
import { SavedLicenseKeyRow } from "./SavedLicenseKeyRow.jsx";
import { LicenseKeyInput } from "./LicenseKeyInput.jsx";
import { LicenseKeyActivation } from "./LicenseKeyActivation.jsx";
import { LicenseActionButtons } from "./LicenseActionButtons.jsx";
import { LicenseErrorMessage } from "./LicenseErrorMessage.jsx";

const UPGRADABLE_PLANS = ["standard", "extended"];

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
  const [showsSavedKey, setShowsSavedKey] = useState(true);
  const { i18n } = useLingui();
  const chatRuntimeContext = useChatRuntimeContext();
  const canUpgrade =
    !chatRuntimeContext.serverHostConfig?.requireLicenseKey &&
    UPGRADABLE_PLANS.includes(licensePayload?.payload?.plan);
  const manageLink = chatRuntimeContext.serverHostConfig?.licenseServerConfig?.manageLink;
  const manageURL = manageLink || `${getIndividualAppUrl()}/license-manager`;
  const recoverLink =
    chatRuntimeContext.serverHostConfig?.licenseServerConfig?.recoverLink ||
    `${getIndividualAppUrl()}/license-manager`;
  const hasLicenseServerConfig = !!chatRuntimeContext.serverHostConfig?.licenseServerConfig;
  const hasSeparateRecoverLink = !!manageLink && manageURL !== recoverLink;
  const licenseKeyInputRef = useRef();
  const focusLicenseKeyInput = (delay) => {
    setTimeout(() => {
      licenseKeyInputRef.current?.focus();
    }, delay);
  };
  useMountEffect(() => {
    if (!savedLicenseKey) {
      getAppStorage().del("INSTANCE_ID");
    }
  });
  useMountEffect(() => {
    setShowsSavedKey(!!savedLicenseKey);
    setLicenseKey("");
    focusLicenseKeyInput(700);
  });
  useEffect(() => {
    setLicenseKey(savedLicenseKey);
  }, [savedLicenseKey]);
  const { isActivating, errorMessage, activateLicenseKey } = useLicenseActivation({
    savedLicenseKey,
    verifyLicenseKey,
    onActivated: (activatedKey) => {
      saveLicenseKey(activatedKey);
      setShowsSavedKey(true);
      onActivated?.();
      onLicenseKeyActivated?.();
    },
  });
  const submitLicenseKey = () => {
    if (licenseKey === "") {
      saveLicenseKey("");
      onActivated?.();
      return;
    }
    return activateLicenseKey(licenseKey);
  };
  const looksLikeOpenAIKey = !!licenseKey && licenseKey.startsWith("sk-");
  return (
    <Box maxWidth="lg">
      {showsSavedKey ? null : (
        <Paragraph mt="0.5" look="muted">
          <Trans id="sevoZH" /* Enter your license key to unlock all premium features. */ />
        </Paragraph>
      )}
      {licenseError ? (
        <Box tone="danger" textSize="sm" mt="4" role="alert">
          <LicenseErrorMessage licenseError={licenseError} manageURL={manageURL} i18n={i18n} />
        </Box>
      ) : null}
      <Stack
        mt="4"
        className="[&_input:disabled]:opacity-60 [&_select:disabled]:opacity-60 [&_textarea:disabled]:opacity-60"
      >
        {showsSavedKey ? (
          <SavedLicenseKeyRow
            savedLicenseKey={savedLicenseKey}
            onChangeKey={() => {
              setShowsSavedKey(false);
              setLicenseKey("");
              focusLicenseKeyInput(100);
            }}
          />
        ) : (
          <LicenseKeyInput
            inputRef={licenseKeyInputRef}
            licenseKey={licenseKey}
            onChange={setLicenseKey}
            isActivating={isActivating}
            canSubmit={!looksLikeOpenAIKey}
            onSubmit={submitLicenseKey}
          />
        )}
      </Stack>
      {showsSavedKey && savedLicenseKey && !hasLicenseServerConfig ? (
        <Paragraph mt="1.5" scale="sm" tone="body">
          <Text
            as="a"
            data-element-id="settings-license-replace-key-link"
            tone="link"
            scale="sm"
            weight="semibold"
            underlineOnHover
            disabledTone="neutral-400"
            disabledDecoration="no-underline"
            href={`${getIndividualAppUrl()}/license-manager`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Trans id="RoIeT5" /* Replace a leaked key */ />
          </Text>
        </Paragraph>
      ) : null}
      {errorMessage ? <RedFieldError role="alert">{errorMessage}</RedFieldError> : null}
      {looksLikeOpenAIKey ? (
        <Paragraph mt="1.5" scale="sm" tone="danger" role="alert">
          <Trans
            id="vVD6Dy" /* That's not a license key. It looks like an OpenAI API Key, not a License Key. Please enter... */
          />
        </Paragraph>
      ) : null}
      {showsSavedKey ? null : (
        <LicenseKeyActivation
          recoverLink={recoverLink}
          isActivating={isActivating}
          canActivate={!!licenseKey && !looksLikeOpenAIKey}
          onActivate={submitLicenseKey}
          onBuyOrUpgrade={onBuyOrUpgrade}
        />
      )}
      {licensePayload ? (
        <Box tone="body" textSize="sm" mt="4">
          <Trans
            id="2LLYJB"
            /* You are on the <0>{0}</0> plan */ values={{
              0: capitalize(licensePayload?.payload?.plan || "?"),
            }}
            components={{
              0: <Text as="b" tone="strong" weight="semibold" />,
            }}
          />
        </Box>
      ) : null}
      <div>
        {showsSavedKey || hasSeparateRecoverLink ? (
          <LicenseActionButtons
            showsSavedKey={showsSavedKey}
            canUpgrade={canUpgrade}
            manageURL={manageURL}
            onBuyOrUpgrade={onBuyOrUpgrade}
          />
        ) : null}
        <div>
          <UnlinkDeviceButton />
        </div>
      </div>
    </Box>
  );
}
