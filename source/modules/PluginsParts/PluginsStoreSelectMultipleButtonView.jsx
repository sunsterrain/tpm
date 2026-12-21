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
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      <Button
        data-element-id="plugins-store-select-multiple-button"
        type="button"
        onClick={() => setFlag(true)}
        variant="menu"
        rounded="xl"
        layout="rowCenter"
        transition="colors"
        box="square"
        noShrink
        className="h-10"
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </Button>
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
        <Stack layout="column" grow className="min-h-0">
          <div
            className={JoinClassNames(
              "shrink-0 pb-4 flex items-center justify-between gap-2 flex-wrap",
              headerLeading ? "pt-4" : "",
            )}
          >
            <Stack layout="row" align="center" gap="2" className="text-base">
              <Button
                data-element-id="plugins-store-back-button"
                onClick={() => callback2(null)}
                variant="linkMuted"
              >
                <Trans id="ohUJJM" />
              </Button>
              <Text as="span" tone="body">
                /
              </Text>
              <Stack layout="row" align="center" justify="start" gap="2">
                <PluginIcon plugin={plugin} size="small" />
                <Text as="p" tone="strong" weight="semibold">
                  {plugin.title}
                </Text>
              </Stack>
            </Stack>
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
                userSettings={plugin.userSettings?.map((userSetting) =>
                  PluginSettingTranslations({
                    i18n,
                    pluginID: plugin.id,
                    setting: userSetting,
                  }),
                )}
                readOnly={true}
                showInput={false}
              />
            </div>
          </div>
        </Stack>
      ) : (
        <div className="flex-1 overflow-y-auto min-h-0 custom-scrollbar flex flex-col gap-4">
          {flag ? (
            <Stack layout="row" align="center" className="gap-8">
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
              <Stack
                layout="row"
                align="center"
                justify="center"
                gap="2"
                className="whitespace-nowrap"
              >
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
              </Stack>
            </Stack>
          ) : null}
          <div className="overflow-auto @container">
            {value && 0 === items.length ? (
              <div className="text-center text-slate-500 dark:text-slate-400 py-10">
                <Trans id="DRof3a" />"{value}"
              </div>
            ) : null}
            <div
              data-element-id="plugins-store-list"
              className="grid grid-cols-1 gap-4 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4"
            >
              {items.map((item) => (
                <div
                  data-element-id="plugins-store-item"
                  data-element-key={item.uuid}
                  className="p-4 gap-2 flex items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer"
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
                  <Stack
                    layout="row"
                    align="center"
                    justify="between"
                    gap="4"
                    className="overflow-hidden"
                  >
                    <Stack
                      layout="row"
                      align="center"
                      justify="start"
                      gap="4"
                      fullWidth
                    >
                      <div className="flex-shrink-0">
                        <PluginIcon plugin={item} size="medium" />
                      </div>
                      <Stack space="1" fullWidth>
                        <Stack
                          layout="wrap"
                          align="center"
                          justify="start"
                          gap="1"
                        >
                          <Text
                            as="p"
                            scale="sm"
                            weight="semibold"
                            className="line-clamp-2"
                          >
                            {item.title}
                          </Text>
                          <Text as="p" layout="rowStart" gap="1">
                            {"AUTH_TYPE_OAUTH" === item.authenticationType ? (
                              <Text
                                as="span"
                                data-tooltip-id="client-plugin-tooltip"
                                tone="strong"
                                scale="xs"
                                rounded="md"
                                className="px-1.5 py-0.5 bg-slate-900/20 dark:bg-white/20"
                              >
                                OAuth
                              </Text>
                            ) : null}
                          </Text>
                        </Stack>
                        <div className="font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                          {(item.overviewMarkdown || "")
                            .replace(/^#(#?) .*\n/, "")
                            .substring(0, 100)}
                        </div>
                      </Stack>
                    </Stack>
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
                  </Stack>
                  {flag ? null : (
                    <div>
                      {installedUUIDs.includes(item.uuid) ? (
                        <Text
                          as="p"
                          tone="success"
                          layout="row"
                          gap="2"
                          className="dark:text-green-400 justify-center"
                        >
                          <CheckIcon className="w-4 h-4" />
                        </Text>
                      ) : (
                        <Button
                          data-element-id="plugins-store-item-install-button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelected([item.uuid], {
                              openSettings: true,
                            });
                            callback([]);
                            callback2(null);
                          }}
                          mutedWhenDisabled
                          rounded="lg"
                          weight="semibold"
                          layout="rowCenter"
                          gap="2"
                          scale="sm"
                          padding="narrow"
                          border
                          className="hover:bg-slate-900/20 active:bg-slate-900/25 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 h-9"
                        >
                          <Trans id="TKQ7K-" />
                        </Button>
                      )}
                    </div>
                  )}
                </div>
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
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
