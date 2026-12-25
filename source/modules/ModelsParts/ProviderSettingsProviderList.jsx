import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import "../Models.jsx";
import { CUSTOM_PROVIDER } from "../ProviderCatalog.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { AppsIcon } from "../icons/ProhibitedAndGridIcons.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ProviderSettingsDialog } from "./ProviderSettingsDialog.jsx";
import { Row } from "../components/ui/Row.jsx";
import { ProviderSettingsProviderSelectButton } from "../components/Models/ProviderSettingsProviderSelectButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { SmallFaintSpan } from "../components/common/SmallFaintSpan.jsx";
import { Button } from "../components/ui/Button.jsx";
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
      <div
        data-element-id="provider-settings-provider-list"
        className="flex flex-row gap-2 overflow-x-auto pb-2 custom-scrollbar lg:h-full lg:flex-col lg:gap-1 lg:overflow-x-hidden lg:overflow-y-auto lg:pb-0"
      >
        <Row
          data-element-id="provider-settings-provider-item"
          data-element-key="all"
          data-provider-item={true}
          position="relative"
          rounded="xl"
          shrinkNone
          className={joinClassNames(
            "transition-all",
            selectedProviderID === "all"
              ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
              : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
          )}
        >
          <ProviderSettingsProviderSelectButton
            onClick={(event) => {
              handleSelectProvider("all", event);
            }}
          >
            <span className="bg-slate-900/10 dark:bg-white/10 rounded-full w-8 h-8 flex items-center justify-center">
              <AppsIcon className="w-[18px] h-[18px]" />
            </span>
            <Text
              grow
              gap="0.5"
              flex
              className="flex-col"
              truncate
              extraClassName="items-start"
            >
              <Text scale="sm" weight="medium">
                <Trans id="f87SjU" /* All models */ />
              </Text>
              <SmallFaintSpan>
                {installedModelsCountByProviderID.all || 0}
                {" /"} {modelsCountByProviderID.all || 0}{" "}
                <Trans id="ZsLF7e" /* enabled */ />
              </SmallFaintSpan>
            </Text>
          </ProviderSettingsProviderSelectButton>
        </Row>
        {providers.map((provider) => {
          const matches = selectedProviderID === provider.id;
          return (
            <Row
              data-element-id="provider-settings-provider-item"
              data-element-key={provider.id}
              data-provider-item={true}
              position="relative"
              rounded="xl"
              shrinkNone
              className={joinClassNames(
                "transition-all",
                matches
                  ? "bg-slate-900/10 dark:bg-white/10 text-slate-900 dark:text-white"
                  : "hover:bg-slate-900/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300",
              )}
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
                  <Text
                    grow
                    gap="0.5"
                    flex
                    className="flex-col"
                    truncate
                    extraClassName="items-start"
                  >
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
                  </Text>
                </InlineRow>
              </ProviderSettingsProviderSelectButton>
              <Row className="pe-2" py="2" extraClassName="ms-auto">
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
                      <span className="block w-2 h-2 bg-green-600 dark:bg-green-500 rounded-full shrink-0" />
                    ) : installedModelsCountByProviderID[provider.id] >= 1 ? (
                      <Text
                        block
                        className="w-2 h-2 bg-orange-500"
                        rounded="full"
                        noShrink
                      />
                    ) : (
                      <span className="block w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full shrink-0" />
                    )}
                  </Text>
                ) : null}
                {provider.id !== CUSTOM_PROVIDER.id && showConfig ? (
                  <Button
                    data-element-id="provider-settings-provider-config-button"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setProviderID(provider.id);
                    }}
                    className="h-9"
                    box="square"
                    layout="rowCenter"
                    rounded="lg"
                    extraClassName="hover:bg-slate-900/10 dark:hover:bg-white/10"
                    transition="colors"
                    data-tooltip-id="global"
                    data-tooltip-content={_({
                      id: "ywFj2D" /* Configuration */,
                    })}
                  >
                    <SettingsGearIcon className="w-[18px] h-[18px]" />
                  </Button>
                ) : null}
              </Row>
            </Row>
          );
        })}
      </div>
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
