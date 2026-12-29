import type { CustomModel, Provider, PluginSettingDefinition } from "../../shared/types";
import { ModelDetailsPlaceholder } from "./ModelsTabContentElements.tsx";
import { ModelProviderColumn } from "./ModelProviderColumn.tsx";
import { ProviderSettingsProviderList } from "./ProviderSettingsProviderList.tsx";

import { GlobalModelSettings } from "./GlobalModelSettings.tsx";
import { Trans } from "@lingui/react";
import { ProviderSettings } from "../providers/ProviderSettings.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.tsx";
import {
  ModelSettingsScrollArea,
  ModelsBackButton,
  ModelsTabColumn,
  ModelsTabContentFrame,
  ParametersRow,
} from "./ModelsTabContentElements.tsx";
import { ModelsTabHeader } from "./ModelsTabHeader.tsx";
import { SelectedModelDetails } from "./SelectedModelDetails.tsx";
import { AddCustomModelDialog } from "./AddCustomModelDialog.tsx";
import { EditCustomModelDialog } from "./EditCustomModelDialog.tsx";
import type { HostConfig, Model } from "../../shared/types";
import type { Dispatch, ElementType, SetStateAction } from "react";

interface ModelsTabContentProps {
  areCustomModelsEnabled: boolean;
  setIsAddModelDialogOpen: Dispatch<SetStateAction<boolean>>;
  tabList: { id: string; label: string }[];
  selectedTab: { id: string; label: string };
  setSelectedTab: Dispatch<SetStateAction<{ id: string; label: string }>>;
  selectedModelID: string;
  setSelectedModelID: (id: null) => void;
  managed: boolean | undefined;
  getProviders: Provider[];
  selectedProviderID: string;
  setSelectedProviderID: Dispatch<SetStateAction<string>>;
  modelsCountByProviderID: Record<string, number>;
  installedModelsCountByProviderID: Record<string, number>;
  providerSettings: Record<string, any>;
  checkProviderConfigured: (providerID: string) => void;
  handlePatchSettings: (value: {
    providerID: string | undefined;
    settings: PluginSettingDefinition[];
    shouldTest: boolean;
  }) => void;
  handleTestSettings: (value: { providerID: string | undefined; settings: PluginSettingDefinition[] | undefined }) => void;
  defaultModel: string;
  modelsByProvider: Record<string, Model[]>;
  setUserInstalledModelIDs: (
    nextStateOrUpdater: string[] | ((previousState: string[]) => string[]),
  ) => void;
  setCustomModels: (
    nextStateOrUpdater:
      | ((previousCustomModels: any[]) => any[])
      | ((previousCustomModels: any) => any)
      | ((previousCustomModels: any) => any[]),
  ) => void;
  modelsWithCustomParams: string[];
  setCustomModel: (value: null) => void;
  customModels: CustomModel[];
  setDefaultModel: (nextStateOrUpdater: any) => void;
  modelsSettings: Record<string, any>;
  setModelsSettings: (nextStateOrUpdater: (previousModelsSettings: any) => any) => void;
  allModels: Model[];
  enforceDefaultModel: boolean;
  canEditModelParameters: boolean;
  ModelInfoView: ElementType<any>;
  getModelInfo: (defaultModel: string) => Model | undefined;
  serverHostConfig: HostConfig;
  isAddModelDialogOpen: boolean;
  customModel: Model;
}

export function ModelsTabContent({
  areCustomModelsEnabled,
  setIsAddModelDialogOpen,
  tabList,
  selectedTab,
  setSelectedTab,
  selectedModelID,
  setSelectedModelID,
  managed,
  getProviders,
  selectedProviderID,
  setSelectedProviderID,
  modelsCountByProviderID,
  installedModelsCountByProviderID,
  providerSettings,
  checkProviderConfigured,
  handlePatchSettings,
  handleTestSettings,
  defaultModel,
  modelsByProvider,
  setUserInstalledModelIDs,
  setCustomModels,
  modelsWithCustomParams,
  setCustomModel,
  customModels,
  setDefaultModel,
  modelsSettings,
  setModelsSettings,
  allModels,
  enforceDefaultModel,
  canEditModelParameters,
  ModelInfoView,
  getModelInfo,
  serverHostConfig,
  isAddModelDialogOpen,
  customModel,
}: ModelsTabContentProps) {
  return (
    <ModelsTabContentFrame data-element-id="models-tab-content">
      <Column gap="4" hSm="full">
        <ModelsTabHeader
          areCustomModelsEnabled={areCustomModelsEnabled}
          setIsAddModelDialogOpen={setIsAddModelDialogOpen}
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
        {selectedTab?.id === "model-list" ? (
          <ModelsTabColumn>
            {selectedModelID ? (
              <ModelsBackButton
                data-element-id="models-back-button"
                theme="transparent"
                size="size10"
                fitWidth
                noShrink
                onClick={() => {
                  setSelectedModelID(null);
                }}
              >
                <span>←</span>
                <span>
                  <Trans id="TRmeuY" /* Back to model list */ />
                </span>
              </ModelsBackButton>
            ) : null}
            {managed ? null : (
              <ModelDetailsPlaceholder wideOnly={selectedModelID}>
                <ProviderSettingsProviderList
                  providers={getProviders}
                  selectedProviderID={selectedProviderID}
                  onSelectProvider={setSelectedProviderID}
                  modelsCountByProviderID={modelsCountByProviderID}
                  installedModelsCountByProviderID={installedModelsCountByProviderID}
                  settingsByProviderID={providerSettings}
                  checkProviderConfigured={checkProviderConfigured}
                  showConfig={true}
                  onPatchSettings={handlePatchSettings}
                  onTestSettings={handleTestSettings}
                />
              </ModelDetailsPlaceholder>
            )}
            <ParametersRow>
              <ModelProviderColumn
                selectedModelID={selectedModelID}
                setSelectedModelID={setSelectedModelID}
                defaultModel={defaultModel}
                modelsByProvider={modelsByProvider}
                selectedProviderID={selectedProviderID}
                setUserInstalledModelIDs={setUserInstalledModelIDs}
                setCustomModels={setCustomModels}
                managed={managed}
                modelsWithCustomParams={modelsWithCustomParams}
              />
              {selectedModelID ? (
                <SelectedModelDetails
                  key={selectedModelID}
                  selectedModelID={selectedModelID}
                  setCustomModel={setCustomModel}
                  customModels={customModels}
                  setCustomModels={setCustomModels}
                  setSelectedModelID={setSelectedModelID}
                  setDefaultModel={setDefaultModel}
                  setUserInstalledModelIDs={setUserInstalledModelIDs}
                  defaultModel={defaultModel}
                  modelsSettings={modelsSettings}
                  setModelsSettings={setModelsSettings}
                  allModels={allModels}
                  managed={managed}
                  enforceDefaultModel={enforceDefaultModel}
                  canEditModelParameters={canEditModelParameters}
                  modelsWithCustomParams={modelsWithCustomParams}
                  ModelInfoView={ModelInfoView}
                  getModelInfo={getModelInfo}
                />
              ) : (
                <WideScreenPlaceholder column displayAt780="flex">
                  <Box squareAspect w="20" opacity="dark 80">
                    <img src="/assets/modellist-icon.webp" />
                  </Box>
                  <Paragraph tone="soft" scale="xs" antialiased>
                    <Trans id="yJwuqX" /* Select a model to view its settings */ />
                  </Paragraph>
                </WideScreenPlaceholder>
              )}
            </ParametersRow>
          </ModelsTabColumn>
        ) : null}
        {selectedTab?.id !== "api-keys" || managed ? null : (
          <Box maxWidth="3xl">
            <ProviderSettings isAPIKeyOptional={serverHostConfig?.isAPIKeyOptional} />
          </Box>
        )}
        {selectedTab?.id === "global-settings" ? (
          <ModelSettingsScrollArea>
            <GlobalModelSettings />
          </ModelSettingsScrollArea>
        ) : null}
      </Column>
      <AddCustomModelDialog
        isAddModelDialogOpen={isAddModelDialogOpen}
        setIsAddModelDialogOpen={setIsAddModelDialogOpen}
        setCustomModels={setCustomModels}
        customModels={customModels}
        setUserInstalledModelIDs={setUserInstalledModelIDs}
        serverHostConfig={serverHostConfig}
      />
      <EditCustomModelDialog
        customModel={customModel}
        setCustomModel={setCustomModel}
        setCustomModels={setCustomModels}
        serverHostConfig={serverHostConfig}
      />
    </ModelsTabContentFrame>
  );
}
