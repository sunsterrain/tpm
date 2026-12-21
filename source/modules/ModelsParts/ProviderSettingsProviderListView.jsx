import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import "../Models.jsx";
import { CUSTOM_PROVIDER } from "../ProviderCatalog.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppsIcon } from "../icons/ProhibitedAndGridIcons.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { ProviderSettingsDialogView } from "./ProviderSettingsDialogView.jsx";
export const ProviderSettingsProviderListView = ({
  providers,
  selectedProviderID,
  onSelectProvider,
  modelsCountByProviderID,
  installedModelsCountByProviderID,
  settingsByProviderID,
  checkProviderConfigured,
  showConfig,
  onPatchSettings,
  onTestSettings,
}) => {
  let { _: u } = useLingui(),
    x = (e, t) => {
      let s = t.currentTarget.closest("[data-provider-item]");
      s &&
        s.scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      onSelectProvider(e);
    },
    [h, g] = React.default.useState(null),
    f = providers.find((e) => e.id === h);
  return (
    <ReactJsxRuntime.Fragment>
      <div
        data-element-id="provider-settings-provider-list"
        className="flex flex-row gap-2 overflow-x-auto pb-2 custom-scrollbar lg:h-full lg:flex-col lg:gap-1 lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0"
      >
        <div
          data-element-id="provider-settings-provider-item"
          data-element-key="all"
          data-provider-item={true}
          className={joinClassNames(
            "relative flex items-center transition-all rounded-xl flex-shrink-0",
            "all" === selectedProviderID
              ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
              : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
          )}
        >
          <button
            data-element-id="provider-settings-provider-select-button"
            className="p-2 flex flex-1 items-center gap-2 whitespace-nowrap outline-none"
            onClick={(e) => {
              x("all", e);
            }}
          >
            <span className="bg-slate-900/10 dark:bg-white/10 rounded-full w-8 h-8 flex items-center justify-center">
              <AppsIcon className="w-[18px] h-[18px]" />
            </span>
            <span className="flex-1 gap-0.5 flex flex-col truncate items-start">
              <span className="text-sm font-medium">
                <Trans id="f87SjU" />
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-300">
                {installedModelsCountByProviderID.all || 0}
                {" /"} {modelsCountByProviderID.all || 0} <Trans id="ZsLF7e" />
              </span>
            </span>
          </button>
        </div>
        {providers.map((e) => {
          let l = selectedProviderID === e.id;
          return (
            <div
              data-element-id="provider-settings-provider-item"
              data-element-key={e.id}
              data-provider-item={true}
              className={joinClassNames(
                "relative flex items-center transition-all rounded-xl flex-shrink-0",
                l
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
              key={e.id}
            >
              <button
                data-element-id="provider-settings-provider-select-button"
                className="p-2 flex flex-1 items-center gap-2 whitespace-nowrap outline-none"
                onClick={(t) => x(e.id, t)}
              >
                <span className="flex items-center gap-2">
                  <ModelAndProviderIcons
                    defaultURL={e.iconURL}
                    size="rounded-medium"
                  />
                  <span className="flex-1 gap-0.5 flex flex-col truncate items-start">
                    <span className="text-sm font-medium">{e.title}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-300">
                      <ReactJsxRuntime.Fragment>
                        {installedModelsCountByProviderID[e.id] || 0}
                        {" /"} {modelsCountByProviderID[e.id] || 0}{" "}
                        <Trans id="ZsLF7e" />
                      </ReactJsxRuntime.Fragment>
                    </span>
                  </span>
                </span>
              </button>
              <div className="pe-2 py-2 ms-auto flex items-center">
                {e.id !== CUSTOM_PROVIDER.id ? (
                  <span
                    className="p-1"
                    data-tooltip-id="global"
                    data-tooltip-content={
                      checkProviderConfigured(e.id)
                        ? u({
                            id: "QHcLEN",
                          })
                        : installedModelsCountByProviderID[e.id] >= 1
                          ? u({
                              id: "_ybDod",
                            })
                          : u({
                              id: "jjaYji",
                            })
                    }
                  >
                    {checkProviderConfigured(e.id) ? (
                      <span className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0" />
                    ) : installedModelsCountByProviderID[e.id] >= 1 ? (
                      <span className="block w-2 h-2 bg-orange-500 rounded-full shrink-0" />
                    ) : (
                      <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" />
                    )}
                  </span>
                ) : null}
                {e.id !== CUSTOM_PROVIDER.id && showConfig ? (
                  <button
                    data-element-id="provider-settings-provider-config-button"
                    type="button"
                    onClick={(t) => {
                      t.stopPropagation();
                      g(e.id);
                    }}
                    className="h-9 aspect-square flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors"
                    data-tooltip-id="global"
                    data-tooltip-content={u({
                      id: "ywFj2D",
                    })}
                  >
                    <SettingsGearIcon className="w-[18px] h-[18px]" />
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
      <ProviderSettingsDialogView
        provider={f}
        settings={settingsByProviderID[f?.id]}
        open={!!f}
        onClose={() => g(null)}
        onPatchSettings={({ settings, shouldTest }) =>
          onPatchSettings({
            providerID: f?.id,
            settings,
            shouldTest,
          })
        }
        onTestSettings={
          onTestSettings
            ? ({ settings } = {}) =>
                onTestSettings({
                  providerID: f?.id,
                  settings,
                })
            : void 0
        }
      />
    </ReactJsxRuntime.Fragment>
  );
};
