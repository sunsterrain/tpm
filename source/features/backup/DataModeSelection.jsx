import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloudLoginForm } from "../authentication/CloudLoginForm.jsx";
import { DevicesIcon } from "../../shared/ui/Dialog.jsx";
import { CloudIcon } from "../../shared/icons/ReactIconsLargeSolidPack.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { BulletList } from "../../shared/ui/common/BulletList.jsx";
import { RedStrong } from "../../shared/ui/common/RedStrong.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LicenseKeyDisplay } from "../../shared/ui/layout/LicenseKeyDisplay.jsx";
import {
  AvailableOnThisDeviceText,
  DataModeCheckIcon,
  DataModeItemRadio,
  DataModeListRadioGroup,
  DataModeOutline,
  DataModeTitle,
  RecommendedText,
} from "./DataModeSelectionElements.jsx";

function formatBytes(byteCount) {
  if (byteCount === 0) return "0 B";
  const unitIndex = Math.floor(Math.log(byteCount) / Math.log(1024));
  return (
    parseFloat((byteCount / Math.pow(1024, unitIndex)).toFixed(1)) +
    " " +
    ["B", "KB", "MB", "GB", "TB"][unitIndex]
  );
}

export function DataModeSelection({
  licensePayload,
  savedLicenseKey,
  onCloudSyncDone,
  onLocalOnlyModeConfirmed,
}) {
  const items = [
    {
      id: "cloud",
      title: i18n._({
        id: "Bp_aCq" /* Cloud Sync */,
      }),
      description: i18n._({
        id: "1cw311" /* Store and sync your data on TypingMind Cloud */,
      }),
      recommended: true,
      icon: () => <CloudIcon className="h-6 w-6 text-blue-500" />,
    },
    {
      id: "local",
      title: i18n._({
        id: "dTa89z" /* Local Only */,
      }),
      description: i18n._({
        id: "pGz_fI" /* Only store your data on this device */,
      }),
      icon: () => <DevicesIcon className="h-6 w-6 text-red-500" />,
    },
  ];
  const [dataMode, setDataMode] = useState(items[0]);
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [availableBytes, setAvailableBytes] = useState(null);
  useEffect(() => {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then((result) => {
          setAvailableBytes(result.quota - result.usage);
        });
      }
    } catch (error) {
      console.error("evaluating storage estimate failed", error);
    }
  }, []);
  const handleDeleteSearchParams = () => {
    const uRL = new URL(window.location.href);
    uRL.searchParams.delete("paddle_transaction_id");
    window.history.replaceState({}, document.title, uRL);
  };
  return (
    <div>
      <fieldset>
        <legend className="text-lg font-bold text-center">
          <Trans id="KrokRF" /* Choose how your data is stored */ />
        </legend>
        <DataModeListRadioGroup
          data-element-id="data-mode-list"
          value={dataMode}
          onChange={setDataMode}
        >
          {items.map((item) => (
            <DataModeItemRadio
              data-element-id="data-mode-item"
              data-element-key={item.id}
              value={item}
              aria-label={item.title}
              aria-description={`${item.description}`}
              key={item.id}
            >
              <Text flex grow>
                <Text flex column>
                  <DataModeTitle>
                    {item.icon()}
                    <span>{item.title}</span>
                  </DataModeTitle>
                  <InlineRow mt="1" scale="sm" tone="captionGray">
                    {item.description}
                  </InlineRow>
                  {item.recommended ? (
                    <RecommendedText>
                      <Trans id="WEYdDv" /* Recommended */ />
                      {" ⋅ "}
                      <Trans id="E4xoys" /* 50 MB Free */ />
                    </RecommendedText>
                  ) : null}
                  {item.id === "local" && availableBytes !== null ? (
                    <AvailableOnThisDeviceText>
                      {formatBytes(availableBytes)}{" "}
                      <Trans id="4jM5os" /* available on this device */ />
                    </AvailableOnThisDeviceText>
                  ) : null}
                </Text>
              </Text>
              <DataModeCheckIcon aria-hidden="true" />
              <DataModeOutline aria-hidden="true" />
            </DataModeItemRadio>
          ))}
        </DataModeListRadioGroup>
      </fieldset>
      {dataMode?.id === "cloud" ? (
        <Stack py="4">
          <CloudLoginForm
            showPasskeyOption={false}
            defaultEmail={licensePayload?.payload?.email}
            customLabel={i18n._({
              id: "Xyoped" /* To get started, we need to verify your email: */,
            })}
            onLoggedIn={() => {
              handleDeleteSearchParams();
              onCloudSyncDone();
            }}
          />
          <hr className="my-4 border-gray-200 dark:border-gray-700" />
          <BulletList>
            <li>
              <Trans
                id="6wedmD"
                /* <0>Automatic Backup/Sync</0>: Your data is securely stored on TypingMind Cloud and automat... */ components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="hTVRJV"
                /* <0>Easy login with email</0>: Login to your account on any device using your registered em... */ components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="XsUTSS"
                /* <0>50 MB free storage</0>: Enough to sync thousands of text chats. Upgrades are available... */ components={{
                  0: <b />,
                }}
              />
            </li>
          </BulletList>
        </Stack>
      ) : dataMode?.id === "local" ? (
        <Stack padding="4">
          <Stack weight="semibold" my="2">
            <Trans id="rXS98F" /* Local Only Mode */ />
          </Stack>
          <BulletList>
            <li>
              <Trans
                id="ib3_yS"
                /* <0>Stored on device</0>: Your data is stored only on this device, no one else can see your... */ components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="G8VkJu"
                /* <0>Unlimited storage</0>: You can store as much data as your device can handle. There is n... */ components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="reZ4Yn"
                /* <0>Login with License Key</0>: Use your license key to activate the app on a new device. I... */ components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="Wk4fQl"
                /* <0>Data lost risk</0>: If you lose your device or your browser cache/storage/cookies is cl... */ components={{
                  0: <RedStrong />,
                }}
              />
            </li>
          </BulletList>
          <div>
            <Stack my="2">
              <Trans
                id="LFGDRf"
                /* Here is your <0>License Key</0>. <1>Please save this key in a safe place.</1> */ components={{
                  0: <b />,
                  1: <RedStrong />,
                }}
              />
            </Stack>
            <LicenseKeyDisplay
              data-element-id="data-mode-copy-license-key-button"
              fill="grayMist"
              onClick={() => navigator.clipboard.writeText(savedLicenseKey)}
            >
              {savedLicenseKey}
            </LicenseKeyDisplay>
            <Stack my="2">
              <Trans
                id="d_uOLs"
                /* You will need this license key when you use TypingMind on another device. You will also re... */ components={{
                  0: <b />,
                }}
              />
            </Stack>
          </div>
          <Stack my="4">
            <FieldLabel layout="rowStart" gap="1" className="text-red-500">
              <input
                data-element-id="data-mode-understood-checkbox"
                type="checkbox"
                className="me-2"
                checked={isChecked}
                onChange={(event) => {
                  setIsChecked(event.target.checked);
                }}
              />
              <Text scale="sm">
                <Trans
                  id="24Fs8p" /* I understand that all of my data (chat messages, agents, prompts, etc.) will be lost if my... */
                />
              </Text>
            </FieldLabel>
          </Stack>
          <Stack my="2" textAlign="center">
            <ActionButton
              data-element-id="data-mode-local-confirm-button"
              onClick={() => {
                handleDeleteSearchParams();
                onLocalOnlyModeConfirmed();
              }}
              type="submit"
              gap="2"
              disabled={!isChecked}
            >
              {showLoadingSpinner ? <LoadingSpinner /> : "→"}
              <span>
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ActionButton>
          </Stack>
        </Stack>
      ) : (
        <Stack padding="4" textAlign="center" tone="captionGray">
          <Trans id="uvUq-_" /* Select a mode to continue */ />
        </Stack>
      )}
    </div>
  );
}
