import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import { ImportIcon } from "../icons/ImportIcon.jsx";
import {
  pluginCatalog,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
} from "../Plugins.jsx";
import { PluginSettingTranslations } from "../plugins/PluginSettingTranslations.jsx";
import { PluginUserSettingsForm } from "../plugins/PluginUserSettingsForm.jsx";
import { PluginOverview } from "../plugins/PluginOAuthCredentialsForm.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { SplitButtonMenuButtonView } from "./SplitButtonMenuButtonView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginsStoreSelectMultipleButton } from "../components/buttons/PluginsStoreSelectMultipleButton.jsx";
import { SubtleTextButton } from "../components/buttons/TextButtons.jsx";
import { RowStart2 } from "../components/layout/Row.jsx";
import { ResponsiveCardGrid } from "../components/layout/Grid.jsx";
import { PluginsStoreItem } from "../components/layout/PluginsStoreItem.jsx";
import { PluginsStoreItemInstallButton } from "../components/buttons/PluginsStoreItemInstallButton.jsx";
export function PluginsStoreSelectMultipleButtonView({
  onSelected,
  installedUUIDs,
  showClientServerBadge,
  onSelectSingleUUID,
  allPlugins,
  showInternalPlugins,
  onCreatePlugin,
  onImportPlugin,
  hideTitle = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}) {
  let { i18n, _: _10 } = useLingui(),
    [plugin, setPlugin] = React.useState(null),
    [_, callback] = React.useState([]),
    [text, setText] = React.useState(""),
    value = searchQuery ?? text,
    [flag, setFlag] = React.useState(false),
    callback2 = (plugin2) => {
      setPlugin(plugin2);
      onDetailChange?.(!!plugin2);
    },
    filtered = pluginCatalog.filter(
      (item) => !installedUUIDs.includes(item.uuid),
    ),
    items = React.useMemo(
      () =>
        (flag ? filtered : pluginCatalog)
          .filter((item) => !!showInternalPlugins || !item.internalPlugin)
          .filter(
            (item) =>
              "" === value ||
              (item.title || "").toLowerCase().includes(value.toLowerCase()) ||
              (item.description || "")
                .toLowerCase()
                .includes(value.toLowerCase()),
          ),
      [value, flag, filtered, showInternalPlugins],
    ),
    items2 = onImportPlugin
      ? [
          {
            id: "import",
            label: <Trans id="mggkmp" />,
            Icon: ImportIcon,
            onClick: onImportPlugin,
          },
        ]
      : [],
    value2 = (
      <PluginsStoreSelectMultipleButton
        type="button"
        onClick={() => setFlag(true)}
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </PluginsStoreSelectMultipleButton>
    ),
    value3 = onCreatePlugin ? (
      <SplitButtonMenuButtonView
        data-element-id="plugins-store-create-plugin-button"
        onClick={() => onCreatePlugin()}
        items={items2}
        className="sm:w-fit w-full max-w-sm whitespace-nowrap"
      >
        <PlusIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="75P1u8" />
        </span>
      </SplitButtonMenuButtonView>
    ) : null;
  return (
    <div
      className={JoinClassNames(
        "flex flex-col",
        embedded && !plugin ? "" : "h-full min-h-0",
      )}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="ohUJJM" />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <ReactJsxRuntime.Fragment>
            <SearchExpandButtonView
              data-element-id="plugins-store-search-input"
              type="search"
              placeholder={_10({
                id: "A1taO8",
              })}
              value={value}
              onChange={(event) => setText(event.target.value)}
              containerClassName={JoinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {value2}
            {value3}
          </ReactJsxRuntime.Fragment>
        )}
      </LeadingHiddenView>
      {plugin ? (
        <div className="flex-1 min-h-0 flex flex-col">
          <div
            className={JoinClassNames(
              "shrink-0 pb-4 flex items-center justify-between gap-2 flex-wrap",
              headerLeading ? "pt-4" : "",
            )}
          >
            <div className="flex items-center gap-2 text-base">
              <SubtleTextButton
                data-element-id="plugins-store-back-button"
                onClick={() => callback2(null)}
              >
                <Trans id="ohUJJM" />
              </SubtleTextButton>
              <span className="text-slate-600 dark:text-slate-400">/</span>
              <RowStart2>
                <PluginIcon plugin={plugin} size="small" />
                <p className="text-slate-900 font-semibold dark:text-white">
                  {plugin.title}
                </p>
              </RowStart2>
            </div>
            <ThemedButton
              data-element-id="plugins-store-detail-install-button"
              onClick={() => {
                onSelected([plugin.uuid], {
                  openSettings: true,
                });
                callback([]);
                callback2(null);
              }}
              type="submit"
              theme="slate"
            >
              <PlusIcon className="w-4 h-4 shrink-0" />
              <Trans id="TKQ7K-" />
            </ThemedButton>
          </div>
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar grid grid-cols-1 sm:grid-cols-2 gap-4">
            <PluginOverview plugin={plugin} />
            <div>
              <div className="text-xl font-semibold">
                <Trans id="xWsR91" />
              </div>
              <PluginUserSettingsForm
                entries={{}}
                onSave={() => {}}
                userSettings={plugin.userSettings?.map((value4) =>
                  PluginSettingTranslations({
                    i18n,
                    pluginID: plugin.id,
                    setting: value4,
                  }),
                )}
                readOnly={true}
                showInput={false}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4">
          {flag ? (
            <div className="flex items-center gap-8">
              <LabeledCheckbox
                data-element-id="plugins-store-select-all-checkbox"
                checked={_?.length === items.length}
                onChange={() => {
                  _?.length === items.length
                    ? callback([])
                    : callback(items.map((item) => item.uuid));
                }}
                label={_10({
                  id: "wgNoIs",
                })}
              />
              <div className="flex items-center justify-center gap-2 whitespace-nowrap">
                <ThemedButton
                  data-element-id="plugins-store-install-selected-button"
                  onClick={() => {
                    onSelected(_);
                    callback([]);
                    setFlag(false);
                  }}
                  type="submit"
                  disabled={0 === _.length}
                  theme="green"
                >
                  <span>
                    <Trans id="TKQ7K-" />
                    {" ("}
                    {_.length})
                  </span>
                </ThemedButton>
                <ThemedButton
                  data-element-id="plugins-store-cancel-selection-button"
                  onClick={() => {
                    callback([]);
                    setFlag(false);
                  }}
                  type="submit"
                  theme="white"
                >
                  <span>
                    <Trans id="dEgA5A" />
                  </span>
                </ThemedButton>
              </div>
            </div>
          ) : null}
          <div className="overflow-auto @container">
            {value && 0 === items.length ? (
              <div className="text-center text-slate-500 dark:text-slate-400 py-10">
                <Trans id="DRof3a" />"{value}"
              </div>
            ) : null}
            <ResponsiveCardGrid data-element-id="plugins-store-list">
              {items.map((item) => (
                <PluginsStoreItem
                  data-element-key={item.uuid}
                  onClick={() => {
                    if (allPlugins && installedUUIDs.includes(item.uuid)) {
                      let found = allPlugins.find(
                        (allPlugin) =>
                          allPlugin.sourceUUID === item.uuid ||
                          allPlugin.uuid === item.uuid,
                      );
                      found?.isOrgPlugin
                        ? onSelectSingleUUID(item.uuid)
                        : onSelectSingleUUID(found.uuid);
                    } else callback2(item);
                  }}
                  key={item.uuid}
                >
                  <div className="flex items-center justify-between overflow-hidden gap-4">
                    <div className="flex items-center justify-start gap-4 w-full">
                      <div className="flex-shrink-0">
                        <PluginIcon plugin={item} size="medium" />
                      </div>
                      <div className="w-full space-y-1">
                        <div className="flex items-center justify-start gap-1 flex-wrap">
                          <p className="text-sm font-semibold line-clamp-2">
                            {item.title}
                          </p>
                          <p className="flex items-center justify-start gap-1">
                            {"AUTH_TYPE_OAUTH" === item.authenticationType ? (
                              <span
                                data-tooltip-id="client-plugin-tooltip"
                                className="text-xs px-1.5 py-0.5 bg-slate-900/20 rounded-md text-slate-900 dark:text-white dark:bg-white/20"
                              >
                                OAuth
                              </span>
                            ) : null}
                          </p>
                        </div>
                        <div className="font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {(item.overviewMarkdown || "")
                            .replace(/^#(#?) .*\n/, "")
                            .substring(0, 100)}
                        </div>
                      </div>
                    </div>
                    {flag ? (
                      <div
                        data-element-id="plugins-store-item-select-panel"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <LabeledCheckbox
                          data-element-id="plugins-store-item-checkbox"
                          checked={_.includes(item.uuid)}
                          onChange={() => {
                            _.includes(item.uuid)
                              ? callback((items3) =>
                                  items3.filter((item2) => item2 !== item.uuid),
                                )
                              : callback((items3) => [...items3, item.uuid]);
                          }}
                        />
                      </div>
                    ) : null}
                  </div>
                  {flag ? null : (
                    <div>
                      {installedUUIDs.includes(item.uuid) ? (
                        <p className="text-green-600 dark:text-green-400 flex items-center justify-center gap-2">
                          <CheckIcon className="w-4 h-4" />
                        </p>
                      ) : (
                        <PluginsStoreItemInstallButton
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelected([item.uuid], {
                              openSettings: true,
                            });
                            callback([]);
                            callback2(null);
                          }}
                        >
                          <Trans id="TKQ7K-" />
                        </PluginsStoreItemInstallButton>
                      )}
                    </div>
                  )}
                </PluginsStoreItem>
              ))}
              {onAddNew && !flag ? (
                <PluginsView
                  data-element-id="plugins-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked}
                >
                  <Trans id="ajKGnB" />
                </PluginsView>
              ) : null}
            </ResponsiveCardGrid>
          </div>
        </div>
      )}
    </div>
  );
}
