import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { DataModeSelectionIcon } from "../ChatPage.jsx";
import { CloudLoginForm } from "../account/CloudLoginForm.jsx";
import { DevicesIcon } from "../Dialog.jsx";
import { CloudIcon } from "../icons/ReactIconsLargeSolidPack.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { RadioGroup, Radio } from "@headlessui/react";
import * as React from "react";
export function DataModeSelection({
  licensePayload,
  savedLicenseKey,
  onCloudSyncDone,
  onLocalOnlyModeConfirmed,
}) {
  let n = [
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
    [i, r] = React.useState(n[0]),
    [l, o] = React.useState(false),
    [d, c] = React.useState(false),
    [u, m] = React.useState(null);
  React.useEffect(() => {
    try {
      navigator.storage &&
        navigator.storage.estimate &&
        navigator.storage.estimate().then((e) => {
          m(e.quota - e.usage);
        });
    } catch (error) {
      console.error("evaluating storage estimate failed", error);
    }
  }, []);
  let x = () => {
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
          value={i}
          onChange={r}
          className="mt-6 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4"
        >
          {n.map((e) => (
            <Radio
              data-element-id="data-mode-item"
              data-element-key={e.id}
              value={e}
              aria-label={e.title}
              aria-description={`${e.description}`}
              className="group relative flex cursor-pointer rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 shadow-sm focus:outline-none data-[focus]:border-blue-600 data-[focus]:ring-2 data-[focus]:ring-blue-600"
              key={e.id}
            >
              <span className="flex flex-1">
                <span className="flex flex-col">
                  <span className=" flex items-center justify-start gap-2 text-sm font-medium text-gray-900 dark:text-white">
                    {e.icon()}
                    <span>{e.title}</span>
                  </span>
                  <span className="mt-1 flex items-center text-sm text-gray-500">
                    {e.description}
                  </span>
                  {e.recommended ? (
                    <span className="text-xs font-semibold mt-1 text-blue-500">
                      <Trans id="WEYdDv" />
                      {" ⋅ "}
                      <Trans id="E4xoys" />
                    </span>
                  ) : null}
                  {"local" === e.id && null !== u ? (
                    <span className="text-xs font-semibold mt-1 text-orange-500">
                      {(function (e) {
                        if (0 === e) return "0 B";
                        let t = Math.floor(Math.log(e) / Math.log(1024));
                        return (
                          parseFloat((e / Math.pow(1024, t)).toFixed(1)) +
                          " " +
                          ["B", "KB", "MB", "GB", "TB"][t]
                        );
                      })(u)}{" "}
                      <Trans id="4jM5os" />
                    </span>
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
      {i?.id === "cloud" ? (
        <div className="py-4 ">
          <CloudLoginForm
            showPasskeyOption={false}
            defaultEmail={licensePayload?.payload?.email}
            customLabel={i18n._({
              id: "Xyoped",
            })}
            onLoggedIn={() => {
              x();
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
      ) : i?.id === "local" ? (
        <div className="p-4 ">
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
            <label className="flex items-center justify-start gap-1 text-red-500">
              <input
                data-element-id="data-mode-understood-checkbox"
                type="checkbox"
                className="me-2"
                checked={d}
                onChange={(e) => {
                  c(e.target.checked);
                }}
              />
              <span className="text-sm">
                <Trans id="24Fs8p" />
              </span>
            </label>
          </div>
          <div className="my-2 text-center">
            <button
              data-element-id="data-mode-local-confirm-button"
              onClick={() => {
                x();
                onLocalOnlyModeConfirmed();
              }}
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2"
              disabled={!d}
            >
              {l ? <LoadingSpinner /> : "→"}
              <span>
                <Trans id="xGVfLh" />
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 text-center text-gray-500">
          <Trans id="uvUq-_" />
        </div>
      )}
    </div>
  );
}
