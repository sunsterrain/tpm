import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import "../Models.jsx";
import { CUSTOM_PROVIDER } from "../ProviderCatalog.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppsIcon } from "../icons/ProhibitedAndGridIcons.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ProviderSettingsDialog } from "./ProviderSettingsDialog.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ProviderSettingsProviderSelectButton } from "../components/Models/ProviderSettingsProviderSelectButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { SmallFaintSpan } from "../components/common/SmallFaintSpan.jsx";

import { AnimatedTabTrack } from "../components/layout/AnimatedTabTrack.jsx";
import { OrangeStatusDot } from "../components/text/OrangeStatusDot.jsx";
import { ProviderNameColumn } from "../components/text/ProviderNameColumn.jsx";
import { RoundIconSlot } from "../components/text/RoundIconSlot.jsx";
import {
  ProviderDisabledDot,
  ProviderEnabledDot,
  ProviderSettingsProviderConfigButton,
  ProviderSettingsProviderListFrame,
} from "./ProviderSettingsProviderListElements.jsx";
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
}) => {
  const { _ } = useLingui();
  const handleSelectProvider = (providerID, event) => {
    const element = event.currentTarget.closest("[data-provider-item]");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
    }
    onSelectProvider(providerID);
  };
  const [providerID, setProviderID] = React.default.useState(null);
  const found = providers.find((provider) => provider.id === providerID);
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
              <AppsIcon className="w-[18px] h-[18px]" />
            </RoundIconSlot>
            <ProviderNameColumn>
              <Text scale="sm" weight="medium">
                <Trans id="f87SjU" /* All models */ />
              </Text>
              <SmallFaintSpan>
                {installedModelsCountByProviderID.all || 0}
                {" /"} {modelsCountByProviderID.all || 0}{" "}
                <Trans id="ZsLF7e" /* enabled */ />
              </SmallFaintSpan>
            </ProviderNameColumn>
          </ProviderSettingsProviderSelectButton>
        </AnimatedTabTrack>
        {providers.map((provider) => {
          const matches = selectedProviderID === provider.id;
          return (
            <AnimatedTabTrack
              data-element-id="provider-settings-provider-item"
              data-element-key={provider.id}
              data-provider-item={true}
              tone={matches ? "strong" : "label"}
              fill={matches ? "slateGlass" : undefined}
              highlight={matches ? undefined : "glassSoft"}
              key={provider.id}
            >
              <ProviderSettingsProviderSelectButton
                onClick={(event) => handleSelectProvider(provider.id, event)}
              >
                <InlineRow gap="2">
                  <ModelAndProviderIcons
                    defaultURL={provider.iconURL}
                    size="rounded-medium"
                  />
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
                    data-tooltip-id="global"
                    data-tooltip-content={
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
                            })
                    }
                  >
                    {checkProviderConfigured(provider.id) ? (
                      <ProviderEnabledDot />
                    ) : installedModelsCountByProviderID[provider.id] >= 1 ? (
                      <OrangeStatusDot block />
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
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "ywFj2D" /* Configuration */,
                    })}
                  >
                    <SettingsGearIcon className="w-[18px] h-[18px]" />
                  </ProviderSettingsProviderConfigButton>
                ) : null}
              </Row>
            </AnimatedTabTrack>
          );
        })}
      </ProviderSettingsProviderListFrame>
      <ProviderSettingsDialog
        provider={found}
        settings={settingsByProviderID[found?.id]}
        open={!!found}
        onClose={() => setProviderID(null)}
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
            : undefined
        }
      />
    </>
  );
};
