import { ModelProviderColumn } from "./ModelProviderColumn.jsx";
import { ProviderSettingsProviderList } from "./ProviderSettingsProviderList.jsx";

import { GlobalModelSettings } from "./GlobalModelSettings.jsx";
import { Trans } from "@lingui/react";
import { ProviderSettings } from "../providers/ProviderSettings.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.jsx";
import {
  ModelSettingsScrollArea,
  ModelsBackButton,
  ModelsTabColumn,
  ModelsTabContentFrame,
  ParametersRow,
} from "./ModelsTabContentElements.jsx";
import { ModelsTabHeader } from "./ModelsTabHeader.jsx";
import { SelectedModelDetails } from "./SelectedModelDetails.jsx";
import { AddCustomModelDialog } from "./AddCustomModelDialog.jsx";
import { EditCustomModelDialog } from "./EditCustomModelDialog.jsx";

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
}) {
  return (
    <ModelsTabContentFrame data-element-id="models-tab-content">
      <Column gap="4" className="sm:h-full">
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
              <aside
                className={joinClassNames(
                  "w-full lg:w-[290px] -mt-2 pt-2 flex-shrink-0 sticky -top-6 z-20 bg-white dark:bg-[--main-dark-color] lg:static lg:z-auto lg:bg-transparent dark:lg:bg-transparent",
                  selectedModelID ? "hidden @[780px]:block" : "",
                )}
              >
                <ProviderSettingsProviderList
                  providers={getProviders}
                  selectedProviderID={selectedProviderID}
                  onSelectProvider={setSelectedProviderID}
                  modelsCountByProviderID={modelsCountByProviderID}
                  installedModelsCountByProviderID={
                    installedModelsCountByProviderID
                  }
                  settingsByProviderID={providerSettings}
                  checkProviderConfigured={checkProviderConfigured}
                  showConfig={true}
                  onPatchSettings={handlePatchSettings}
                  onTestSettings={handleTestSettings}
                />
              </aside>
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
                <WideScreenPlaceholder className="@[780px]:flex flex-col">
                  <Box squareAspect w="20" className="dark:opacity-80">
                    <img src="/assets/modellist-icon.webp" />
                  </Box>
                  <Paragraph tone="soft" scale="xs" antialiased>
                    <Trans
                      id="yJwuqX" /* Select a model to view its settings */
                    />
                  </Paragraph>
                </WideScreenPlaceholder>
              )}
            </ParametersRow>
          </ModelsTabColumn>
        ) : null}
        {selectedTab?.id !== "api-keys" || managed ? null : (
          <div className="max-w-3xl">
            <ProviderSettings
              isAPIKeyOptional={serverHostConfig?.isAPIKeyOptional}
            />
          </div>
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
