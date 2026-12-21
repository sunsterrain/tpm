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
import { DisableAllPluginsButton } from "../../components/buttons/DisableAllPluginsButton.jsx";
import { NewPluginPresetButton } from "../../components/buttons/NewPluginPresetButton.jsx";
import { ManagePluginsRow } from "../../components/layout/ManagePluginsRow.jsx";
export function renderPluginsNavMenuButton({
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
                <span
                  className={joinClassNames(
                    activatePlugins
                      ? "bg-blue-600"
                      : "dark:bg-slate-400 bg-slate-900/50",
                    "flex items-center justify-center rounded-full p-[4px]",
                  )}
                >
                  <ModularGridIcon className="text-white h-4 w-4" />
                </span>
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
              <div className="text-slate-900 dark:text-white h-full flex flex-col gap-2">
                {activatePlugins && allowModifyPlugins ? (
                  <div className="pb-2 border-b border-slate-200 dark:border-slate-700 flex flex-col flex-1 min-h-0">
                    <div className="flex-none mb-2 flex items-center gap-1">
                      <div className="flex-1 min-w-0">
                        <SearchInput
                          data-element-id="plugins-nav-search-input"
                          ref={ref}
                          value={value}
                          onKeyDown={(event) => {
                            " " === event.key && event.stopPropagation();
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
                      </div>
                      <DisableAllPluginsButton
                        type="button"
                        aria-label={i18n._({
                          id: "B4j_x4",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "B4j_x4",
                        })}
                        disabled={0 === enabledPluginUUIDs.length}
                        onClick={disableAllPlugins}
                      >
                        <WidthHeightView2 className="w-5 h-5" />
                      </DisableAllPluginsButton>
                      <NewPluginPresetButton
                        type="button"
                        aria-label={i18n._({
                          id: "dMVx8s",
                        })}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "dMVx8s",
                        })}
                        onClick={value2}
                      >
                        <WidthHeightView16 className="w-5 h-5" />
                      </NewPluginPresetButton>
                    </div>
                    {0 === allPlugins.length ? (
                      <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-2">
                        <Trans id="Eo6Lg5" />
                      </div>
                    ) : null}
                    <div className="overflow-y-auto custom-scrollbar flex-1">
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
                      {value && 0 === _.length && 0 === W10.length ? (
                        <div className="text-sm text-center text-slate-600 dark:text-slate-400 py-4">
                          <Trans
                            id="a7C1a-"
                            values={{
                              searchKeyword: value,
                            }}
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}
                <div className="antialiased flex flex-col gap-2 flex-none">
                  {allowModifyPlugins ? null : (
                    <div className="p-2 text-sm font-semibold text-gray-600 dark:text-slate-400">
                      <Trans id="bPwU1X" />
                    </div>
                  )}
                  {activatePlugins && inactive ? (
                    <div className="p-2 text-sm font-semibold text-gray-600 dark:text-slate-400">
                      <Trans id="-f7Oe7" />
                    </div>
                  ) : null}
                  <MenuItem>
                    <ManagePluginsRow
                      onClick={() => {
                        onOpenPluginSettings();
                      }}
                    >
                      <div className="flex items-center gap-1 truncate">
                        <span className="flex items-center justify-center w-[24px] h-[24px]">
                          <SettingsGearIcon className="w-5 h-5" />
                        </span>
                        <span className="truncate">
                          <Trans id="ohUJJM" />
                        </span>
                        {allowModifyPlugins && V10?.togglePlugins ? (
                          <span className="ms-1 text-slate-500 dark:text-slate-400 text-xs">
                            <PlatformShortcut showBracket={true}>
                              {"⌘⌥" + V10.togglePlugins}
                            </PlatformShortcut>
                          </span>
                        ) : null}
                      </div>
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
                    </ManagePluginsRow>
                  </MenuItem>
                </div>
              </div>
            </MenuItems>
          </Transition>
        </ReactJsxRuntime.Fragment>
      )}
    </Menu>
  );
}
