import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { SettingsGearIcon } from "../../icons/SettingsGearIcon.jsx";
import { SearchInput } from "../../ui/SearchInput.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ModularGridIcon } from "../../icons/ModularGridIcon.jsx";
import {
  WidthHeightView2,
  WidthHeightView16,
  PlatformShortcut,
} from "../../ChatPage.jsx";
import { joinClassNames, isTouchDevice } from "../../ChatUtilities.jsx";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { ChevronDownIcon as ReactChevronDownIcon } from "@heroicons/react/24/outline";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginPresetDialog } from "../PluginPresetDialog.jsx";
import * as React from "react";
import { PluginPresetMenuItemView } from "../PluginPresetMenuItemView.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function PluginsNavMenuButton({
  hidePluginsOnMobile,
  preset,
  setPreset,
  allPlugins,
  savePreset,
  deletePreset,
  activatePlugins,
  Z: Z10,
  Y: Y10,
  readyToUsePlugins,
  w: callback,
  enabledPluginsMap,
  y: ref,
  allowModifyPlugins,
  b: value,
  j: callback2,
  enabledPluginUUIDs,
  disableAllPlugins,
  q: value2,
  pluginPresets,
  W: W10,
  getPresetState,
  applyPreset,
  O: O10,
  J: J10,
  K: K10,
  H: H10,
  G: G10,
  L: L10,
  _,
  inactive,
  onOpenPluginSettings,
  V: V10,
  setActivatePlugins,
}) {
  return (
    <Menu
      as="div"
      className={joinClassNames(
        hidePluginsOnMobile ? "hidden sm:block" : "",
        "sm:relative",
      )}
    >
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <PluginPresetDialog
            preset={preset}
            onClose={() => setPreset(null)}
            allPlugins={allPlugins}
            onSave={savePreset}
            onDelete={deletePreset}
          />
          <MenuButton
            data-element-id="plugins-nav-menu-button"
            aria-label={i18n._({
              id: "QyQQ0D",
            })}
            className={joinClassNames(
              open
                ? "bg-slate-900/20 dark:bg-white/20"
                : "dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25",
              "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 cursor-default inline-flex items-center justify-center p-2 rounded-lg transition-colors",
            )}
          >
            {activatePlugins && Z10?.length > 0 ? (
              Y10(Z10)
            ) : activatePlugins && readyToUsePlugins?.length > 0 ? (
              Y10(readyToUsePlugins)
            ) : (
              <ReactJsxRuntime.Fragment>
                <Text
                  layout="row"
                  rounded="full"
                  className={joinClassNames(
                    "justify-center p-[4px]",
                    activatePlugins
                      ? "bg-blue-600"
                      : "dark:bg-slate-400 bg-slate-900/50",
                  )}
                >
                  <ModularGridIcon className="text-white h-4 w-4" />
                </Text>
              </ReactJsxRuntime.Fragment>
            )}
            <ChevronDownIcon className="w-[18px] h-[18px] dark:text-slate-400 text-slate-600" />
          </MenuButton>
          <Transition
            as={React.Fragment}
            beforeEnter={() => callback(enabledPluginsMap)}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
            afterEnter={() => {
              open && ref.current && !isTouchDevice() && ref.current.focus();
            }}
          >
            <MenuItems
              data-element-id="plugins-nav-menu"
              modal={false}
              anchor="top start"
              className={joinClassNames(
                allPlugins.length > 7 && activatePlugins && allowModifyPlugins
                  ? "h-[calc(100vh-250px)]"
                  : "h-auto",
                "[--anchor-padding:1rem] [--anchor-max-height:450px] sm:[--anchor-max-height:600px] sm:start-auto sm:mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:4px] dark:bg-[--main-dark-popup-color] absolute top-full z-50 w-[calc(100vw-2rem)] sm:w-[380px] rounded-[16px] bg-white shadow-lg focus:outline-none",
              )}
            >
              <Stack
                className="text-slate-900 dark:text-white"
                fullHeight
                layout="column"
                gap="2"
              >
                {activatePlugins && allowModifyPlugins ? (
                  <Stack
                    pb="2"
                    borderBottom
                    className="border-slate-200 dark:border-slate-700"
                    layout="column"
                    grow
                    minHeightZero
                  >
                    <Stack
                      className="flex-none"
                      mb="2"
                      layout="row"
                      align="center"
                      gap="1"
                    >
                      <Stack grow minZero>
                        <SearchInput
                          data-element-id="plugins-nav-search-input"
                          ref={ref}
                          value={value}
                          onKeyDown={(event) => {
                            event.key === " " && event.stopPropagation();
                          }}
                          onChange={(event) => {
                            callback2(event.target.value);
                          }}
                          placeholder={i18n._({
                            id: "A1taO8",
                          })}
                          autoComplete="off"
                          type="search"
                        />
                      </Stack>
                      <button
                        type="button"
                        data-element-id="disable-all-plugins-button"
                        aria-label={i18n._({
                          id: "B4j_x4",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "B4j_x4",
                        })}
                        disabled={enabledPluginUUIDs.length === 0}
                        className="flex-none w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400 disabled:cursor-default"
                        onClick={disableAllPlugins}
                      >
                        <WidthHeightView2 className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        data-element-id="new-plugin-preset-button"
                        aria-label={i18n._({
                          id: "dMVx8s",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "dMVx8s",
                        })}
                        className="flex-none w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20"
                        onClick={value2}
                      >
                        <WidthHeightView16 className="w-5 h-5" />
                      </button>
                    </Stack>
                    {allPlugins.length === 0 ? (
                      <Stack
                        textSize="sm"
                        textAlign="center"
                        className="text-slate-600 dark:text-slate-400"
                        py="2"
                      >
                        <Trans id="Eo6Lg5" />
                      </Stack>
                    ) : null}
                    <Stack overflow="yAuto" scrollbar grow>
                      {pluginPresets.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-presets-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="_TEOcd" />
                                  {" ("}
                                  {W10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel role="group">
                                {W10.map((item) => {
                                  let { members, active, disabledReason } =
                                    getPresetState(item);
                                  return (
                                    <PluginPresetMenuItemView
                                      preset={item}
                                      members={members}
                                      active={active}
                                      disabled={
                                        !activatePlugins || !!disabledReason
                                      }
                                      disabledReason={disabledReason}
                                      onApply={applyPreset}
                                      onEdit={setPreset}
                                      key={item.id}
                                    />
                                  );
                                })}
                              </DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {O10.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-enabled-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="RxzN1M" />
                                  {" ("}
                                  {O10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel>{O10.map(J10)}</DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {K10.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-plugins-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="ohUJJM" />
                                  {" ("}
                                  {K10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel>{K10.map(J10)}</DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {H10.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-mcp-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="nA8kxD" />
                                  {" ("}
                                  {H10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel>{H10.map(J10)}</DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {G10.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-skills-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="PCSkw2" />
                                  {" ("}
                                  {G10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel>{G10.map(J10)}</DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {L10.length > 0 ? (
                        <Disclosure defaultOpen={true}>
                          {({ open: open2 }) => (
                            <ReactJsxRuntime.Fragment>
                              <DisclosureButton
                                data-element-id="plugins-nav-model-tools-section-button"
                                className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                              >
                                <span>
                                  <Trans id="7vG7kF" />
                                  {" ("}
                                  {L10.length})
                                </span>
                                <ReactChevronDownIcon
                                  className={joinClassNames(
                                    "w-4 h-4 transition-transform",
                                    open2 ? "rotate-180" : "",
                                  )}
                                />
                              </DisclosureButton>
                              <DisclosurePanel>{L10.map(J10)}</DisclosurePanel>
                            </ReactJsxRuntime.Fragment>
                          )}
                        </Disclosure>
                      ) : null}
                      {value && _.length === 0 && W10.length === 0 ? (
                        <Stack
                          textSize="sm"
                          textAlign="center"
                          className="text-slate-600 dark:text-slate-400"
                          py="4"
                        >
                          <Trans
                            id="a7C1a-"
                            values={{
                              searchKeyword: value,
                            }}
                          />
                        </Stack>
                      ) : null}
                    </Stack>
                  </Stack>
                ) : null}
                <Stack
                  antialiased
                  layout="column"
                  gap="2"
                  className="flex-none"
                >
                  {allowModifyPlugins ? null : (
                    <Stack
                      padding="2"
                      textSize="sm"
                      weight="semibold"
                      className="text-gray-600 dark:text-slate-400"
                    >
                      <Trans id="bPwU1X" />
                    </Stack>
                  )}
                  {activatePlugins && inactive ? (
                    <Stack
                      padding="2"
                      textSize="sm"
                      weight="semibold"
                      className="text-gray-600 dark:text-slate-400"
                    >
                      <Trans id="-f7Oe7" />
                    </Stack>
                  ) : null}
                  <MenuItem>
                    <div
                      data-element-id="manage-plugins-row"
                      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full rounded-[10px] flex items-center justify-between gap-2 px-2 py-1.5 text-base sm:text-sm cursor-pointer hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                      onClick={() => {
                        onOpenPluginSettings();
                      }}
                    >
                      <Stack layout="row" align="center" gap="1" truncate>
                        <span className="flex items-center justify-center w-[24px] h-[24px]">
                          <SettingsGearIcon className="w-5 h-5" />
                        </span>
                        <Text truncate>
                          <Trans id="ohUJJM" />
                        </Text>
                        {allowModifyPlugins && V10?.togglePlugins ? (
                          <Text className="ms-1" tone="soft" scale="xs">
                            <PlatformShortcut showBracket={true}>
                              {"⌘⌥" + V10.togglePlugins}
                            </PlatformShortcut>
                          </Text>
                        ) : null}
                      </Stack>
                      {allowModifyPlugins ? (
                        <span
                          data-element-id="plugins-nav-activate-panel"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <ConfigurableToggleSwitch
                            data-element-id="plugins-nav-activate-toggle"
                            enabled={activatePlugins}
                            setEnabled={setActivatePlugins}
                          />
                        </span>
                      ) : null}
                    </div>
                  </MenuItem>
                </Stack>
              </Stack>
            </MenuItems>
          </Transition>
        </ReactJsxRuntime.Fragment>
      )}
    </Menu>
  );
}
