import type { ComponentProps, Key } from "react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ModelProviderColumn } from "./ModelProviderColumn.tsx";
import { ProviderSettingsProviderList } from "./ProviderSettingsProviderList.tsx";
import { GlobalModelSettings } from "./GlobalModelSettings.tsx";
import { Trans } from "@lingui/react";
import { ProviderSettings } from "../providers/ProviderSettings.tsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.tsx";
import { ModelsTabHeader } from "./ModelsTabHeader.tsx";
import { SelectedModelDetails } from "./SelectedModelDetails.tsx";
import { AddCustomModelDialog } from "./AddCustomModelDialog.tsx";
import { EditCustomModelDialog } from "./EditCustomModelDialog.tsx";
import { useModelsPage } from "./useModelsPage.ts";

function ModelDetailsPlaceholder({
  wideOnly,
  ...props
}: Omit<ComponentProps<"aside">, "wideOnly"> & { wideOnly: Key }) {
  return (
    <aside
      className={`bg-white dark:bg-[--main-dark-color] lg:bg-transparent dark:lg:bg-transparent w-full sticky -mt-2 pt-2 flex-shrink-0 z-20 -top-6 lg:static lg:z-auto lg:w-[290px] ${wideOnly ? "hidden @[780px]:block" : ""}`}
      {...props}
    />
  );
}

function Models(props: {}) {
  const {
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
    getModelInfo,
    serverHostConfig,
    isAddModelDialogOpen,
    customModel,
  } = useModelsPage();

  return (
    <div
      className="@container pt-6 pb-4 px-4 h-[calc(100svh-var(--workspace-height))] sm:h-[100svh] overflow-auto"
      data-element-id="models-tab-content"
    >
      <div className="flex flex-col gap-4 sm:h-full">
        <ModelsTabHeader
          areCustomModelsEnabled={areCustomModelsEnabled}
          setIsAddModelDialogOpen={setIsAddModelDialogOpen}
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
        {selectedTab?.id === "model-list" ? (
          <div className="flex flex-col flex-grow lg:flex-row gap-6 min-h-0 w-full">
            {selectedModelID ? (
              <ThemedButton
                className="@[780px]:hidden flex dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 w-fit shrink-0"
                data-element-id="models-back-button"
                theme="transparent"
                size="size10"
                onClick={() => {
                  setSelectedModelID(null);
                }}
              >
                <span>←</span>
                <span>
                  <Trans id="Back to model list" />
                </span>
              </ThemedButton>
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
            <div className="flex gap-6 flex-grow min-h-0 w-full">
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
                  getModelInfo={getModelInfo}
                />
              ) : (
                <WideScreenPlaceholder className="flex-col @[780px]:flex">
                  <div className="aspect-square w-20 dark:opacity-80">
                    <img src="/assets/modellist-icon.webp" />
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs antialiased">
                    <Trans id="Select a model to view its settings" />
                  </p>
                </WideScreenPlaceholder>
              )}
            </div>
          </div>
        ) : null}
        {selectedTab?.id !== "api-keys" || managed ? null : (
          <div className="max-w-3xl">
            <ProviderSettings isAPIKeyOptional={serverHostConfig?.isAPIKeyOptional} />
          </div>
        )}
        {selectedTab?.id === "global-settings" ? (
          <div className="sm:px-4 custom-scrollbar sm:h-full sm:overflow-y-auto">
            <GlobalModelSettings />
          </div>
        ) : null}
      </div>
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
    </div>
  );
}

export const ModelsApi = {
  default: Models,
};
