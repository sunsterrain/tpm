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
import { SlateBodyParagraph } from "../../components/common/SlateBodyParagraph.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { TrailingMutedText } from "../../components/common/TrailingMutedText.jsx";
export function CloudFilesClearSelectionButton({
  eb: eb2,
  eL: eL2,
  T: T10,
  syncStats,
  x: value,
  E: E10,
  eg: eg2,
  eC: eC2,
  H: H10,
  C: C10,
  h: value2,
  g: value3,
  y: value4,
  eN: eN2,
  ew: ew2,
  p: value5,
  eA: eA2,
  ex: ex2,
  eo: eo2,
}) {
  return (
    <div className="flex flex-col @[600px]:flex-row gap-4 @[600px]:items-center justify-between p-4 bg-slate-50 dark:bg-white/5 rounded-xl">
      {eb2 && eL2 > 0 ? null : eb2 ? (
        <SlateBodyParagraph>
          <Trans id="QQv0M7" />
        </SlateBodyParagraph>
      ) : (
        <Stack layout="column" gap="2">
          <Text as="p" className="leading-none" scale="base" weight="medium">
            <Trans id="7FaY4u" />
          </Text>
          <Stack
            layout="row"
            align="center"
            gap="1"
            className="text-slate-600 dark:text-slate-300"
          >
            <span>{LocalizedFileSizeFormatter(T10)}</span>•
            {syncStats?.totalUsageBytes ? (
              <span>
                {value.format((T10 / syncStats.totalUsageBytes) * 100)}%
                <Trans id="wWDq1N" />
              </span>
            ) : null}
            •
            <span>
              {E10}{" "}
              {1 === E10
                ? i18n._({
                    id: "_uUlFU",
                  })
                : i18n._({
                    id: "hgr8eo",
                  })}
            </span>
          </Stack>
        </Stack>
      )}
      {eL2 > 0 ? (
        <div className="flex @[600px]:flex-row flex-row-reverse @[600px]:me-0 me-auto items-center gap-3">
          <div className="whitespace-nowrap flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <button
              data-element-id="cloud-files-clear-selection-button"
              onClick={() => eg2(false)}
              className="bg-slate-900/10 hover:bg-slate-900/20 transition-all dark:bg-white/10 dark:hover:bg-white/20 active:bg-slate-900/25 dark:active:bg-white/25 rounded-full p-1"
            >
              <CloseIcon className="w-4 h-4 shrink-0" />
            </button>
            <span>
              {eL2} <Trans id="-6YAwo" />
            </span>
          </div>
          {eb2 ? (
            <ReactJsxRuntime.Fragment>
              <ConfirmationButton
                data-element-id="cloud-files-bulk-permanent-delete-button"
                onConfirmed={() => {
                  eC2(H10.filter((item) => C10[item.id]));
                }}
                disabled={0 === eL2 || value2 || value3}
                className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative"
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "HiwCVF",
                    })}
                    className="text-white"
                    weight="medium"
                    px="2.5"
                  >
                    <Trans id="Aqw8Kb" />
                  </Text>
                )}
              >
                {value2 && !value3 && !value4 && eL2 > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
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
                  let filtered = H10.filter((item) => C10[item.id]);
                  await eN2(filtered);
                }}
                disabled={0 === eL2 || value2 || value4}
                className="gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-green-600/80 active:bg-green-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-green-600 text-white justify-center items-center inline-flex focus-visible:outline-green-600 focus-visible:outline-offset-2 overflow-hidden relative"
              >
                {value2 && !value4 && eL2 > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <FillSecondaryfillView className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="yKu_3Y" />
                </span>
              </button>
            </ReactJsxRuntime.Fragment>
          ) : (
            <Stack layout="inline" rounded="md" align="stretch">
              <ConfirmationButton
                data-element-id="cloud-files-bulk-delete-button"
                onConfirmed={() => {
                  ew2(H10.filter((item) => C10[item.id]));
                }}
                disabled={0 === eL2 || value2 || value5}
                className={joinClassNames(
                  "gap-1.5 disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 hover:bg-red-600/80 active:bg-red-600/75 transition-colors text-center text-sm font-medium px-3 py-2 whitespace-nowrap rounded-lg bg-red-600 text-white justify-center items-center inline-flex focus-visible:outline-red-600 focus-visible:outline-offset-2 overflow-hidden relative",
                  eA2 ? "rounded-e-none" : "",
                )}
                confirmText={() => (
                  <Text
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H",
                    })}
                    className="text-white"
                    weight="medium"
                    px="2.5"
                  >
                    <Trans id="Aqw8Kb" />
                  </Text>
                )}
              >
                {value2 && !value5 && eL2 > 0 ? (
                  <TrailingMutedText>
                    <LoadingSpinner />
                  </TrailingMutedText>
                ) : (
                  <TrashIcon className="w-4 h-4 shrink-0" />
                )}
                <span>
                  <Trans id="cnGeoo" />
                </span>
              </ConfirmationButton>
              {eA2 ? (
                <Menu as="div" className="relative">
                  <MenuButton
                    data-element-id="cloud-files-bulk-actions-menu-button"
                    disabled={value2 || ex2 || value5}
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
                        onClick={() => eo2(true)}
                        className="text-red-600 dark:text-red-400 data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] antialiased flex-none text-sm flex items-center gap-2 truncate px-2 py-2 cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                      >
                        <TrashIcon className="w-4 h-4" />
                        <Trans
                          id="YfacLa"
                          values={{
                            totalResult: E10,
                          }}
                        />
                      </button>
                    </MenuItem>
                  </MenuItems>
                </Menu>
              ) : null}
            </Stack>
          )}
        </div>
      ) : null}
    </div>
  );
}
