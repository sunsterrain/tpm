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
import { ProviderSettingsProviderList } from "../components/layout/ProviderSettingsProviderList.jsx";
import { ProviderSettingsProviderSelectButton } from "../components/buttons/ProviderSettingsProviderSelectButton.jsx";
import { ProviderSettingsProviderConfigButton } from "../components/buttons/ProviderSettingsProviderConfigButton.jsx";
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
  let { _: _ } = useLingui(),
    callback = (value, value2) => {
      let element = value2.currentTarget.closest("[data-provider-item]");
      element &&
        element.scrollIntoView({
          behavior: "smooth",
          inline: "start",
          block: "nearest",
        });
      onSelectProvider(value);
    },
    [state, setState] = React.default.useState(null),
    found = providers.find((provider) => provider.id === state);
  return (
    <ReactJsxRuntime.Fragment>
      <ProviderSettingsProviderList>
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
          <ProviderSettingsProviderSelectButton
            onClick={(event) => {
              callback("all", event);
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
          </ProviderSettingsProviderSelectButton>
        </div>
        {providers.map((provider) => {
          let matches = selectedProviderID === provider.id;
          return (
            <div
              data-element-id="provider-settings-provider-item"
              data-element-key={provider.id}
              data-provider-item={true}
              className={joinClassNames(
                "relative flex items-center transition-all rounded-xl flex-shrink-0",
                matches
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
              key={provider.id}
            >
              <ProviderSettingsProviderSelectButton
                onClick={(event) => callback(provider.id, event)}
              >
                <span className="flex items-center gap-2">
                  <ModelAndProviderIcons
                    defaultURL={provider.iconURL}
                    size="rounded-medium"
                  />
                  <span className="flex-1 gap-0.5 flex flex-col truncate items-start">
                    <span className="text-sm font-medium">
                      {provider.title}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-300">
                      <ReactJsxRuntime.Fragment>
                        {installedModelsCountByProviderID[provider.id] || 0}
                        {" /"} {modelsCountByProviderID[provider.id] || 0}{" "}
                        <Trans id="ZsLF7e" />
                      </ReactJsxRuntime.Fragment>
                    </span>
                  </span>
                </span>
              </ProviderSettingsProviderSelectButton>
              <div className="pe-2 py-2 ms-auto flex items-center">
                {provider.id !== CUSTOM_PROVIDER.id ? (
                  <span
                    className="p-1"
                    data-tooltip-id="global"
                    data-tooltip-content={
                      checkProviderConfigured(provider.id)
                        ? _({
                            id: "QHcLEN",
                          })
                        : installedModelsCountByProviderID[provider.id] >= 1
                          ? _({
                              id: "_ybDod",
                            })
                          : _({
                              id: "jjaYji",
                            })
                    }
                  >
                    {checkProviderConfigured(provider.id) ? (
                      <span className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0" />
                    ) : installedModelsCountByProviderID[provider.id] >= 1 ? (
                      <span className="block w-2 h-2 bg-orange-500 rounded-full shrink-0" />
                    ) : (
                      <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" />
                    )}
                  </span>
                ) : null}
                {provider.id !== CUSTOM_PROVIDER.id && showConfig ? (
                  <ProviderSettingsProviderConfigButton
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setState(provider.id);
                    }}
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "ywFj2D",
                    })}
                  >
                    <SettingsGearIcon className="w-[18px] h-[18px]" />
                  </ProviderSettingsProviderConfigButton>
                ) : null}
              </div>
            </div>
          );
        })}
      </ProviderSettingsProviderList>
      <ProviderSettingsDialogView
        provider={found}
        settings={settingsByProviderID[found?.id]}
        open={!!found}
        onClose={() => setState(null)}
        onPatchSettings={({ settings, shouldTest }) =>
          onPatchSettings({
            providerID: found?.id,
            settings,
            shouldTest,
          })
        }
        onTestSettings={
          onTestSettings
            ? ({ settings } = {}) =>
                onTestSettings({
                  providerID: found?.id,
                  settings,
                })
            : void 0
        }
      />
    </ReactJsxRuntime.Fragment>
  );
};
