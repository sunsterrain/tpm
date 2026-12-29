import { LocalOnlyModeStep } from "./LocalOnlyModeStep.tsx";

import { CloudLoginForm } from "../authentication/CloudLoginForm.tsx";
import { DevicesIcon } from "../../shared/icons/DevicesIcon.tsx";
import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useState, type ComponentProps } from "react";

import { BulletList } from "./ui/BulletList.tsx";

import { CheckCircleIcon } from "@heroicons/react/20/solid";
import { Radio, RadioGroup } from "@headlessui/react";

import type { LicensePayload } from "../../shared/types";

function DataModeItemRadio(props: ComponentProps<typeof Radio>) {
  return (
    <Radio
      className="group relative flex cursor-pointer rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm focus:outline-none data-[focus]:border-blue-600 data-[focus]:ring-2 data-[focus]:ring-blue-600"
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
      title: i18n._("Cloud Sync"),
      description: i18n._("Store and sync your data on TypingMind Cloud"),
      recommended: true,
      icon: () => <CloudIcon className="h-6 w-6 text-blue-500" />,
    },
    {
      id: "local",
      title: i18n._("Local Only"),
      description: i18n._("Only store your data on this device"),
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
        <legend className="text-lg font-bold text-center">
          <Trans id="Choose how your data is stored" />
        </legend>
        <RadioGroup
          className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4"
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
              <span className="flex flex-1">
                <span className="flex flex-col">
                  <span className="flex items-center justify-start gap-2 text-sm font-medium text-gray-900 dark:text-white">
                    {item.icon()}
                    <span>{item.title}</span>
                  </span>
                  <span className="flex items-center mt-1 text-sm text-gray-500">
                    {item.description}
                  </span>
                  {item.recommended ? (
                    <span className="text-xs font-semibold mt-1 text-blue-500">
                      <Trans id="Recommended" />
                      {" ⋅ "}
                      <Trans id="50 MB Free" />
                    </span>
                  ) : null}
                  {item.id === "local" && availableBytes !== null ? (
                    <span className="text-xs font-semibold mt-1 text-orange-500">
                      {formatBytes(availableBytes)} <Trans id="available on this device" />
                    </span>
                  ) : null}
                </span>
              </span>
              <CheckCircleIcon
                className="h-5 w-5 text-blue-500 [.group:not([data-checked])_&]:invisible"
                aria-hidden="true"
              />
              <span
                className="rounded-lg absolute border-transparent pointer-events-none -inset-px border-2 group-data-[focus]:border group-data-[checked]:border-blue-600"
                aria-hidden="true"
              />
            </DataModeItemRadio>
          ))}
        </RadioGroup>
      </fieldset>
      {dataMode?.id === "cloud" ? (
        <div className="py-4">
          <CloudLoginForm
            showPasskeyOption={false}
            defaultEmail={licensePayload?.payload?.email}
            customLabel={i18n._("To get started, we need to verify your email:")}
            onLoggedIn={() => {
              handleDeleteSearchParams();
              onCloudSyncDone();
            }}
          />
          <hr className="border-gray-200 dark:border-gray-700 my-4" />
          <BulletList>
            <li>
              <Trans
                id="<0>Automatic Backup/Sync</0>: Your data is securely stored on TypingMind Cloud and automatically synced between devices."
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="<0>Easy login with email</0>: Login to your account on any device using your registered email address. No need to re-enter your license key every time."
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="<0>50 MB free storage</0>: Enough to sync thousands of text chats. Upgrades are available for more storage. If you exceed this limit, you can still use the app but you won't be able to sync new data."
                components={{
                  0: <b />,
                }}
              />
            </li>
          </BulletList>
        </div>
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
        <div className="p-4 text-center text-gray-500">
          <Trans id="Select a mode to continue" />
        </div>
      )}
    </div>
  );
}
