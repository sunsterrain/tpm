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
import { Row } from "../../shared/ui/Row.tsx";
import { ProviderSettingsProviderSelectButton } from "../providers/ProviderSettingsProviderSelectButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { SmallFaintSpan } from "../../shared/ui/common/SmallFaintSpan.tsx";
import { AnimatedTabTrack } from "../../shared/ui/layout/AnimatedTabTrack.tsx";
import { ProviderNameColumn } from "./ui/ProviderNameColumn.tsx";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Dispatch, MouseEvent, SetStateAction, ComponentProps } from "react";

function ProviderSettingsProviderListFrame(props: StackProps) {
  return (
    <Stack
      layout="row"
      gap="2"
      gapLg="1"
      pb="2"
      overflow="xAuto"
      scrollbar
      className="flex-row lg:h-full lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0"
      {...props}
    />
  );
}

function ProviderEnabledDot(props: ComponentProps<"span">) {
  return (
    <span
      className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0"
      {...props}
    />
  );
}

function ProviderDisabledDot(props: ComponentProps<"span">) {
  return (
    <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" {...props} />
  );
}

function ProviderSettingsProviderConfigButton(props: ButtonProps) {
  return (
    <Button
      h="9"
      box="square"
      layout="rowCenter"
      rounded="lg"
      extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10"
      transition="colors"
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
  const { _ } = useLingui();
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
          tone={selectedProviderID === "all" ? "strong" : "label"}
          fill={selectedProviderID === "all" ? "slateGlass" : undefined}
          highlight={selectedProviderID === "all" ? undefined : "glassSoft"}
        >
          <ProviderSettingsProviderSelectButton
            onClick={(event) => {
              handleSelectProvider("all", event);
            }}
          >
            <RoundIconSlot fill="slateGlass">
              <AppsIcon size="18px" />
            </RoundIconSlot>
            <ProviderNameColumn>
              <Text scale="sm" weight="medium">
                <Trans id="f87SjU" /* All models */ />
              </Text>
              <SmallFaintSpan>
                {installedModelsCountByProviderID.all || 0}
                {" /"} {modelsCountByProviderID.all || 0} <Trans id="ZsLF7e" /* enabled */ />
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
              tone={isSelected ? "strong" : "label"}
              fill={isSelected ? "slateGlass" : undefined}
              highlight={isSelected ? undefined : "glassSoft"}
              key={provider.id}
            >
              <ProviderSettingsProviderSelectButton
                onClick={(event) => handleSelectProvider(provider.id, event)}
              >
                <InlineRow gap="2">
                  <ModelAndProviderIcons defaultURL={provider.iconURL} size="rounded-medium" />
                  <ProviderNameColumn>
                    <Text scale="sm" weight="medium">
                      {provider.title}
                    </Text>
                    <SmallFaintSpan>
                      <>
                        {installedModelsCountByProviderID[provider.id] || 0}
                        {" /"} {modelsCountByProviderID[provider.id] || 0}{" "}
                        <Trans id="ZsLF7e" /* enabled */ />
                      </>
                    </SmallFaintSpan>
                  </ProviderNameColumn>
                </InlineRow>
              </ProviderSettingsProviderSelectButton>
              <Row pe="2" py="2" extraClassName="ms-auto">
                {provider.id !== CUSTOM_PROVIDER.id ? (
                  <Text
                    padding="1"
                    {...tooltip(
                      checkProviderConfigured(provider.id)
                        ? _({
                            id: "QHcLEN" /* Connected */,
                          })
                        : installedModelsCountByProviderID[provider.id] >= 1
                          ? _({
                              id: "_ybDod" /* API key setup required */,
                            })
                          : _({
                              id: "jjaYji" /* API key not configured */,
                            }),
                    )}
                  >
                    {checkProviderConfigured(provider.id) ? (
                      <ProviderEnabledDot />
                    ) : installedModelsCountByProviderID[provider.id] >= 1 ? (
                      <StatusDot tone="warning" block />
                    ) : (
                      <ProviderDisabledDot />
                    )}
                  </Text>
                ) : null}
                {provider.id !== CUSTOM_PROVIDER.id && showConfig ? (
                  <ProviderSettingsProviderConfigButton
                    data-element-id="provider-settings-provider-config-button"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setProviderID(provider.id);
                    }}
                    {...tooltip(
                      _({
                        id: "ywFj2D" /* Configuration */,
                      }),
                    )}
                  >
                    <SettingsGearIcon size="18px" />
                  </ProviderSettingsProviderConfigButton>
                ) : null}
              </Row>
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
