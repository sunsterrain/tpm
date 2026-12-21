import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import { FillSecondaryfillView } from "../../Account.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { LocalizedFileSizeFormatter } from "../../attachments/LocalizedFileSizeFormatter.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function renderCloudFilesClearSelectionButton({
  eb,
  eL,
  T,
  syncStats,
  x,
  E,
  eg,
  eC,
  H,
  C,
  h,
  g,
  y,
  eN,
  ew,
  p,
  eA,
  ex,
  eo,
}) {
  return (
    <div className="flex flex-col @[600px]:flex-row gap-4 @[600px]:items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl">
      {eb && eL > 0 ? null : eb ? (
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <Trans id="QQv0M7" />
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          <p className="leading-none text-base font-medium">
            <Trans id="7FaY4u" />
          </p>
          <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
            <span>{LocalizedFileSizeFormatter(T)}</span>•
            {syncStats?.totalUsageBytes ? (
              <span>
                {x.format((T / syncStats.totalUsageBytes) * 100)}%
                <Trans id="wWDq1N" />
              </span>
            ) : null}
            •
            <span>
              {E}{" "}
              {1 === E
                ? i18n._({
                    id: "_uUlFU",
                  })
                : i18n._({
                    id: "hgr8eo",
                  })}
            </span>
          </div>
        </div>
      )}
      {eL > 0 ? (
        <div className="flex @[600px]:flex-row flex-row-reverse @[600px]:me-0 me-auto items-center gap-3">
          <div className="whitespace-nowrap flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <button
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => eg(false)}
              className="bg-slate-900/10 hover:bg-slate-900/20 transition-all dark:bg-white/10 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-full p-1"
            >
              <CloseIcon className="w-4 h-4 shrink-0" />
            </button>
            <span>
              {eL} <Trans id="-6YAwo" />
            </span>
          </div>
          {eb ? (
            <ReactJsxRuntime.Fragment>
              <ConfirmationButton
                data-element-id="cloud-files-bulk-permanent-delete-button"
                onConfirmed={() => {
                  eC(H.filter((e) => C[e.id]));
                }}
                disabled={0 === eL || h || g}
                className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                confirmText={() => (
                  <span
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "HiwCVF",
                    })}
                    className="text-white font-medium px-2.5"
                  >
                    <Trans id="Aqw8Kb" />
                  </span>
                )}
              >
                {h && !g && !y && eL > 0 ? (
                  <div className="me-0.5 text-slate-600 dark:text-slate-400">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <TrashIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="AHveU-" />
                </span>
              </ConfirmationButton>
              <button
                data-element-id="cloud-files-bulk-restore-button"
                onClick={async () => {
                  let e = H.filter((e) => C[e.id]);
                  await eN(e);
                }}
                disabled={0 === eL || h || y}
                className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-green-600/80 active:bg-green-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-green-600 text-white justify-center items-center inline-flex focus-visible:outline-green-600 focus-visible:outline-offset-2 overflow-hidden relative"
              >
                {h && !y && eL > 0 ? (
                  <div className="me-0.5 text-slate-600 dark:text-slate-400">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <FillSecondaryfillView className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="yKu_3Y" />
                </span>
              </button>
            </ReactJsxRuntime.Fragment>
          ) : (
            <div className="inline-flex rounded-md items-stretch">
              <ConfirmationButton
                data-element-id="cloud-files-bulk-delete-button"
                onConfirmed={() => {
                  ew(H.filter((e) => C[e.id]));
                }}
                disabled={0 === eL || h || p}
                className={joinClassNames(
                  "gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative",
                  eA ? "rounded-e-none" : "",
                )}
                confirmText={() => (
                  <span
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H",
                    })}
                    className="text-white font-medium px-2.5"
                  >
                    <Trans id="Aqw8Kb" />
                  </span>
                )}
              >
                {h && !p && eL > 0 ? (
                  <div className="me-0.5 text-slate-600 dark:text-slate-400">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <TrashIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="cnGeoo" />
                </span>
              </ConfirmationButton>
              {eA ? (
                <Menu as="div" className="relative">
                  <MenuButton
                    data-element-id="cloud-files-bulk-actions-menu-button"
                    disabled={h || ex || p}
                    className="h-full px-2 rounded-lg justify-center items-center inline-flex text-center text-sm font-medium disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-white bg-red-600 focus-visible:outline-red-600 focus-visible:outline-offset-2 rounded-s-none border-s border-black/40 disabled:border-black/5"
                  >
                    <ChevronDownIcon className="w-4 h-4" />
                  </MenuButton>
                  <MenuItems
                    data-element-id="cloud-files-bulk-actions-menu"
                    anchor="bottom end"
                    className="mt-1 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 w-[200px] rounded-[16px] bg-white shadow-lg focus:outline-none"
                  >
                    <MenuItem>
                      <button
                        data-element-id="cloud-files-delete-all-menu-item"
                        onClick={() => eo(true)}
                        className="text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                      >
                        <TrashIcon className="w-4 h-4" />
                        <Trans
                          id="YfacLa"
                          values={{
                            totalResult: E,
                          }}
                        />
                      </button>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
