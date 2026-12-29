import { Box } from "../../shared/ui/Box.tsx";
import { LocalOnlyModeStep } from "./LocalOnlyModeStep.tsx";

import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { DevicesIcon } from "../../shared/icons/DevicesIcon.tsx";
import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { BulletList } from "./ui/BulletList.tsx";

import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { Radio, RadioGroup } from "@headlessui/react";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";
import type { LicensePayload } from "../../shared/types";

type DataModeListRadioGroupProps = Omit<ComponentProps<typeof RadioGroup>, "onChange"> & {
  onChange?: (...args: any[]) => void;
};

function DataModeListRadioGroup(props: DataModeListRadioGroupProps) {
  return (
    <RadioGroup className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4" {...props} />
  );
}

function DataModeItemRadio(props: ComponentProps<typeof Radio>) {
  return (
    <Radio
      className="group relative flex cursor-pointer rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm focus:outline-none data-[focus]:border-blue-600 data-[focus]:ring-2 data-[focus]:ring-blue-600"
      {...props}
    />
  );
}

function DataModeTitle(props: TextProps) {
  return <Text layout="rowStart" gap="2" scale="sm" weight="medium" tone="grayStrong" {...props} />;
}

function RecommendedText(props: TextProps) {
  return <Text scale="xs" weight="semibold" mt="1" tone="accentLight" {...props} />;
}

function AvailableOnThisDeviceText(props: TextProps) {
  return <Text scale="xs" weight="semibold" mt="1" tone="warning" {...props} />;
}

function DataModeCheckIcon(props: { "aria-hidden"?: boolean | "true" | "false" }) {
  return (
    <CheckCircleIcon
      className="h-5 w-5 text-blue-500 [.group:not([data-checked])_&]:invisible"
      {...props}
    />
  );
}

function DataModeOutline(props: TextProps) {
  return (
    <Text
      rounded="lg"
      position="absolute"
      line="transparent"
      clickThrough
      className="-inset-px border-2 group-data-[focus]:border group-data-[checked]:border-blue-600"
      {...props}
    />
  );
}

function formatBytes(byteCount: number) {
  if (byteCount === 0) return "0 B";
  const unitIndex = Math.floor(Math.log(byteCount) / Math.log(1024));
  return (
    parseFloat((byteCount / Math.pow(1024, unitIndex)).toFixed(1)) +
    " " +
    ["B", "KB", "MB", "GB", "TB"][unitIndex]
  );
}

interface DataModeSelectionProps {
  licensePayload: LicensePayload;
  savedLicenseKey: string;
  onCloudSyncDone: () => void;
  onLocalOnlyModeConfirmed: () => void;
}

export function DataModeSelection({
  licensePayload,
  savedLicenseKey,
  onCloudSyncDone,
  onLocalOnlyModeConfirmed,
}: DataModeSelectionProps) {
  const dataModes = [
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
  const [dataMode, setDataMode] = useState(dataModes[0]);
  const [isContinuing, setIsContinuing] = useState(false);
  const [hasConfirmed, setHasConfirmed] = useState(false);
  const [availableBytes, setAvailableBytes] = useState<number | null>(null);
  useEffect(() => {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        navigator.storage.estimate().then((result) => {
          setAvailableBytes(result.quota! - result.usage!);
        });
      }
    } catch (error) {
      console.error("evaluating storage estimate failed", error);
    }
  }, []);
  const handleDeleteSearchParams = () => {
    const parsedURL = new URL(window.location.href);
    parsedURL.searchParams.delete("paddle_transaction_id");
    window.history.replaceState({}, document.title, parsedURL);
  };
  return (
    <div>
      <fieldset>
        <Text as="legend" scale="lg" weight="bold" layout="center">
          <Trans id="KrokRF" /* Choose how your data is stored */ />
        </Text>
        <DataModeListRadioGroup
          data-element-id="data-mode-list"
          value={dataMode}
          onChange={setDataMode}
        >
          {dataModes.map((item) => (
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
          <Box as="hr" line="gray" my="4" />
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
        <LocalOnlyModeStep
          savedLicenseKey={savedLicenseKey}
          hasConfirmed={hasConfirmed}
          setHasConfirmed={setHasConfirmed}
          handleDeleteSearchParams={handleDeleteSearchParams}
          onLocalOnlyModeConfirmed={onLocalOnlyModeConfirmed}
          isContinuing={isContinuing}
        />
      ) : (
        <Stack padding="4" textAlign="center" tone="captionGray">
          <Trans id="uvUq-_" /* Select a mode to continue */ />
        </Stack>
      )}
    </div>
  );
}
