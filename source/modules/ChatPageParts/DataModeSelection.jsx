import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { DataModeSelectionIcon } from "../ChatPage.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import { DevicesIcon } from "../Dialog.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { RadioGroup, Radio } from "@headlessui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
export function DataModeSelection({
  licensePayload,
  savedLicenseKey,
  onCloudSyncDone,
  onLocalOnlyModeConfirmed,
}) {
  let items = [
      {
        id: "cloud",
        title: i18n._({
          id: "Bp_aCq",
        }),
        description: i18n._({
          id: "1cw311",
        }),
        recommended: true,
        icon: () => <CloudIcon className="h-6 w-6 text-blue-500" />,
      },
      {
        id: "local",
        title: i18n._({
          id: "dTa89z",
        }),
        description: i18n._({
          id: "pGz_fI",
        }),
        icon: () => <DevicesIcon className="h-6 w-6 text-red-500" />,
      },
    ],
    [value, setValue] = React.useState(items[0]),
    [flag, setFlag] = React.useState(false),
    [isChecked, setIsChecked] = React.useState(false),
    [state, setState] = React.useState(null);
  React.useEffect(() => {
    try {
      navigator.storage &&
        navigator.storage.estimate &&
        navigator.storage.estimate().then((result) => {
          setState(result.quota - result.usage);
        });
    } catch (error) {
      console.error("evaluating storage estimate failed", error);
    }
  }, []);
  let callback = () => {
    let uRL = new URL(window.location.href);
    uRL.searchParams.delete("paddle_transaction_id");
    window.history.replaceState({}, document.title, uRL);
  };
  return (
    <div>
      <fieldset>
        <legend className="text-lg font-bold text-center">
          <Trans id="KrokRF" />
        </legend>
        <RadioGroup
          data-element-id="data-mode-list"
          value={value}
          onChange={setValue}
          className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4"
        >
          {items.map((item) => (
            <Radio
              data-element-id="data-mode-item"
              data-element-key={item.id}
              value={item}
              aria-label={item.title}
              aria-description={`${item.description}`}
              className="group relative flex cursor-pointer rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm focus:outline-none data-[focus]:border-blue-600 data-[focus]:ring-2 data-[focus]:ring-blue-600"
              key={item.id}
            >
              <span className="flex flex-1">
                <span className="flex flex-col">
                  <Text
                    as="span"
                    scale="sm"
                    weight="medium"
                    layout="rowStart"
                    gap="2"
                    className="text-gray-900 dark:text-white"
                  >
                    {item.icon()}
                    <span>{item.title}</span>
                  </Text>
                  <Text
                    as="span"
                    tone="captionGray"
                    scale="sm"
                    layout="row"
                    className="mt-1"
                  >
                    {item.description}
                  </Text>
                  {item.recommended ? (
                    <Text
                      as="span"
                      scale="xs"
                      weight="semibold"
                      className="mt-1 text-blue-500"
                    >
                      <Trans id="WEYdDv" />
                      {" ⋅ "}
                      <Trans id="E4xoys" />
                    </Text>
                  ) : null}
                  {"local" === item.id && null !== state ? (
                    <Text
                      as="span"
                      scale="xs"
                      weight="semibold"
                      className="mt-1 text-orange-500"
                    >
                      {(function (value2) {
                        if (0 === value2) return "0 B";
                        let value3 = Math.floor(
                          Math.log(value2) / Math.log(1024),
                        );
                        return (
                          parseFloat(
                            (value2 / Math.pow(1024, value3)).toFixed(1),
                          ) +
                          " " +
                          ["B", "KB", "MB", "GB", "TB"][value3]
                        );
                      })(state)}{" "}
                      <Trans id="4jM5os" />
                    </Text>
                  ) : null}
                </span>
              </span>
              <DataModeSelectionIcon
                aria-hidden="true"
                className={
                  "h-5 w-5 text-blue-500 [.group:not([data-checked])_&]:invisible"
                }
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-lg border-2 border-transparent group-data-[focus]:border group-data-[checked]:border-blue-600"
              />
            </Radio>
          ))}
        </RadioGroup>
      </fieldset>
      {value?.id === "cloud" ? (
        <div className="py-4 ">
          <CloudLoginForm
            showPasskeyOption={false}
            defaultEmail={licensePayload?.payload?.email}
            customLabel={i18n._({
              id: "Xyoped",
            })}
            onLoggedIn={() => {
              callback();
              onCloudSyncDone();
            }}
          />
          <hr className="my-4 border-gray-200 dark:border-gray-700" />
          <ul className="ps-4 list-disc space-y-2">
            <li>
              <Trans
                id="6wedmD"
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="hTVRJV"
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="XsUTSS"
                components={{
                  0: <b />,
                }}
              />
            </li>
          </ul>
        </div>
      ) : value?.id === "local" ? (
        <Stack padding="4">
          <div className="font-semibold my-2">
            <Trans id="rXS98F" />
          </div>
          <ul className="ps-4 list-disc space-y-2">
            <li>
              <Trans
                id="ib3_yS"
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="G8VkJu"
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="reZ4Yn"
                components={{
                  0: <b />,
                }}
              />
            </li>
            <li>
              <Trans
                id="Wk4fQl"
                components={{
                  0: <b className="text-red-500" />,
                }}
              />
            </li>
          </ul>
          <div>
            <div className="my-2">
              <Trans
                id="LFGDRf"
                components={{
                  0: <b />,
                  1: <b className="text-red-500" />,
                }}
              />
            </div>
            <div
              data-element-id="data-mode-copy-license-key-button"
              className="text-center text-lg font-bold bg-gray-100 p-2 rounded-md dark:bg-gray-700"
              onClick={() => navigator.clipboard.writeText(savedLicenseKey)}
            >
              {savedLicenseKey}
            </div>
            <div className="my-2">
              <Trans
                id="d_uOLs"
                components={{
                  0: <b />,
                }}
              />
            </div>
          </div>
          <div className="my-4">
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
              <Text as="span" scale="sm">
                <Trans id="24Fs8p" />
              </Text>
            </FieldLabel>
          </div>
          <div className="my-2 text-center">
            <Button
              data-element-id="data-mode-local-confirm-button"
              onClick={() => {
                callback();
                onLocalOnlyModeConfirmed();
              }}
              type="submit"
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="2"
              focusRing
              scale="sm"
              padding="md"
              disabled={!isChecked}
            >
              {flag ? <LoadingSpinner /> : "→"}
              <span>
                <Trans id="xGVfLh" />
              </span>
            </Button>
          </div>
        </Stack>
      ) : (
        <Stack padding="4" textAlign="center" className="text-gray-500">
          <Trans id="uvUq-_" />
        </Stack>
      )}
    </div>
  );
}
