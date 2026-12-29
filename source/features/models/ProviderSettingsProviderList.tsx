import type { ComponentProps, Dispatch, MouseEvent, SetStateAction } from "react";
import type { Provider, PluginSettingDefinition } from "../../shared/types";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { StatusDot } from "../../shared/ui/StatusDot.tsx";
import { SettingsGearIcon } from "../../shared/icons/SettingsGearIcon.tsx";
import { CUSTOM_PROVIDER } from "../providers/ProviderCatalog.ts";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";
import { AppsIcon } from "../../shared/icons/AppsIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ProviderSettingsDialog } from "./ProviderSettingsDialog.tsx";

import { ProviderSettingsProviderSelectButton } from "../providers/ProviderSettingsProviderSelectButton.tsx";

import { SmallFaintSpan } from "../../shared/ui/common/SmallFaintSpan.tsx";
import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.tsx";
import { ProviderNameColumn } from "./ui/ProviderNameColumn.tsx";

import { Button } from "../../shared/ui/Button.tsx";

function ProviderSettingsProviderListFrame(props: ComponentProps<"div">) {
  return (
    <div
      className="flex gap-2 lg:gap-1 pb-2 overflow-x-auto custom-scrollbar flex-row lg:h-full lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0"
      {...props}
    />
  );
}

interface ProviderSettingsProviderListProps {
  providers: Provider[];
  selectedProviderID: string;
  onSelectProvider: Dispatch<SetStateAction<string>>;
  modelsCountByProviderID: Record<string, number>;
  installedModelsCountByProviderID: Record<string, number>;
  settingsByProviderID: Record<string, any>;
  checkProviderConfigured: (providerID: string) => any;
  showConfig: boolean;
  onPatchSettings: (value: {
    providerID: string | undefined;
    settings: PluginSettingDefinition[];
    shouldTest: boolean;
  }) => void;
  onTestSettings: (value: {
    providerID: string | undefined;
    settings: PluginSettingDefinition[] | undefined;
  }) => void;
}

export const ProviderSettingsProviderList = ({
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
}: ProviderSettingsProviderListProps) => {
  const { _: translate } = useLingui();
  const handleSelectProvider = (providerID: string, event: MouseEvent<HTMLButtonElement>) => {
    const providerItemElement = event.currentTarget.closest("[data-provider-item]");
    if (providerItemElement) {
      providerItemElement.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
    onSelectProvider(providerID);
  };
  const [providerID, setProviderID] = React.useState<string | null>(null);
  const matchingProvider = providers.find((provider) => provider.id === providerID);
  return (
    <>
      <ProviderSettingsProviderListFrame data-element-id="provider-settings-provider-list">
        <AnimatedTabTrack
          data-element-id="provider-settings-provider-item"
          data-element-key="all"
          data-provider-item={true}
          className={`${selectedProviderID === "all" ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"} ${selectedProviderID === "all" ? "bg-slate-900/10 dark:bg-white/10" : ""} ${selectedProviderID === "all" ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/10"}`}
        >
          <ProviderSettingsProviderSelectButton
            onClick={(event) => {
              handleSelectProvider("all", event);
            }}
          >
            <span className="flex items-center h-8 w-8 rounded-full justify-center bg-slate-900/10 dark:bg-white/10">
              <AppsIcon className="w-[18px] h-[18px]" />
            </span>
            <ProviderNameColumn>
              <span className="text-sm font-medium">
                <Trans id="All models" />
              </span>
              <SmallFaintSpan>
                {installedModelsCountByProviderID.all || 0}
                {" /"} {modelsCountByProviderID.all || 0} <Trans id="enabled" />
              </SmallFaintSpan>
            </ProviderNameColumn>
          </ProviderSettingsProviderSelectButton>
        </AnimatedTabTrack>
        {providers.map((provider) => {
          const isSelected = selectedProviderID === provider.id;
          return (
            <AnimatedTabTrack
              data-element-id="provider-settings-provider-item"
              data-element-key={provider.id}
              data-provider-item={true}
              className={`${isSelected ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"} ${isSelected ? "bg-slate-900/10 dark:bg-white/10" : ""} ${isSelected ? "" : "hover:bg-slate-900/10 dark:hover:bg-white/10"}`}
              key={provider.id}
            >
              <ProviderSettingsProviderSelectButton
                onClick={(event) => handleSelectProvider(provider.id, event)}
              >
                <span className="flex items-center gap-2">
                  <ModelAndProviderIcons defaultURL={provider.iconURL} size="rounded-medium" />
                  <ProviderNameColumn>
                    <span className="text-sm font-medium">{provider.title}</span>
                    <SmallFaintSpan>
                      <>
                        {installedModelsCountByProviderID[provider.id] || 0}
                        {" /"} {modelsCountByProviderID[provider.id] || 0} <Trans id="enabled" />
                      </>
                    </SmallFaintSpan>
                  </ProviderNameColumn>
                </span>
              </ProviderSettingsProviderSelectButton>
              <div className="flex items-center pe-2 py-2 ms-auto">
                {provider.id !== CUSTOM_PROVIDER.id ? (
                  <span
                    className="p-1"
                    {...tooltip(
                      checkProviderConfigured(provider.id)
                        ? translate("Connected")
                        : installedModelsCountByProviderID[provider.id] >= 1
                          ? translate("API key setup required")
                          : translate("API key not configured"),
                    )}
                  >
                    {checkProviderConfigured(provider.id) ? (
                      <span className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0" />
                    ) : installedModelsCountByProviderID[provider.id] >= 1 ? (
                      <StatusDot tone="warning" block />
                    ) : (
                      <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" />
                    )}
                  </span>
                ) : null}
                {provider.id !== CUSTOM_PROVIDER.id && showConfig ? (
                  <Button
                    className="h-9 aspect-square flex items-center justify-center rounded-lg hover:bg-slate-900/10 dark:hover:bg-white/10 transition-colors"
                    data-element-id="provider-settings-provider-config-button"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setProviderID(provider.id);
                    }}
                    {...tooltip(translate("Configuration"))}
                  >
                    <SettingsGearIcon className="w-[18px] h-[18px]" />
                  </Button>
                ) : null}
              </div>
            </AnimatedTabTrack>
          );
        })}
      </ProviderSettingsProviderListFrame>
      <ProviderSettingsDialog
        provider={matchingProvider}
        settings={settingsByProviderID[matchingProvider?.id!]}
        open={!!matchingProvider}
        onClose={() => setProviderID(null)}
        onPatchSettings={({ settings, shouldTest }) =>
          onPatchSettings({
            providerID: matchingProvider?.id,
            settings,
            shouldTest,
          })
        }
        onTestSettings={
          onTestSettings
            ? ({ settings } = {}) =>
                onTestSettings({
                  providerID: matchingProvider?.id,
                  settings,
                })
            : undefined
        }
      />
    </>
  );
};
