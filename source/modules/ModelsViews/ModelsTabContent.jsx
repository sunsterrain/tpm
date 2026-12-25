import { TabBar } from "../ui/TabBar.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ProviderSettingsProviderList } from "../ModelsParts/ProviderSettingsProviderList.jsx";
import { ModelList } from "../ModelsParts/ModelList.jsx";
import { ModelDetails } from "../ModelsParts/ModelDetails.jsx";
import { GlobalModelSettings } from "../ModelsParts/GlobalModelSettings.jsx";
import { CustomModelEditor } from "../ModelsParts/CustomModelEditor.jsx";
import { Trans } from "@lingui/react";
import { defaultModelId, cloneValue } from "../ChatUtilities.jsx";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import { ProviderSettings } from "../ProviderSettings.jsx";
import { AppDialog } from "../Dialog.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function ModelsTabContent({
  isChatFeatureEnabledResult,
  setFlag: _,
  tabList,
  selectedTab,
  setSelectedTab,
  selectedModelID,
  setSelectedModelID,
  managed,
  getProviders: $10,
  selectedProviderID,
  setSelectedProviderID,
  modelsCountByProviderID,
  installedModelsCountByProviderID,
  providerSettings,
  checkProviderConfigured,
  handlePatchSettings,
  handleTestSettings,
  defaultModel2: defaultModel,
  getTotal,
  setUserInstalledModelIDs,
  setCustomModels,
  modelsWithCustomParams,
  setCustomModel,
  customModels,
  setDefaultModel2: setDefaultModel,
  modelsSettings2: modelsSettings,
  setModelsSettings2: setModelsSettings,
  allModels,
  enforceDefaultModel,
  isChatFeatureEnabledResult2,
  ModelInfoView,
  getModelInfo,
  serverHostConfig,
  isAppDialogOpen,
  customModel,
}) {
  return (
    <ContainerBox
      data-element-id="models-tab-content"
      pt="6"
      pb="4"
      px="4"
      className="h-[calc(100svh-var(--workspace-height))] sm:h-[100svh]"
      overflow="auto"
    >
      <Column gap="4" className="sm:h-full">
        <Stack space="2">
          <div>
            <SplitRow align="start" gap="2" className="ps-2">
              <div>
                <Heading scale="xl3" weight="bold">
                  <Trans id="__nm2_" /* Models */ />
                </Heading>
              </div>
              <div>
                {isChatFeatureEnabledResult ? (
                  <ThemedButton
                    onClick={() => _(true)}
                    data-element-id="add-custom-model-button"
                    className="whitespace-nowrap"
                  >
                    <span>
                      <Trans id="QafHeA" /* Add custom model */ />
                    </span>
                  </ThemedButton>
                ) : null}
              </div>
            </SplitRow>
            <div className="text-slate-600 dark:text-slate-400 text-sm ps-2 sm:mt-0 mt-2">
              <Trans
                id="V7tkSw" /* Manage your models and add custom models */
              />
            </div>
          </div>
          <TabBar
            data-element-id="models-tab-list"
            tabList={tabList}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        </Stack>
        {selectedTab?.id === "model-list" ? (
          <Column
            className="lg:flex-row flex-grow"
            gap="6"
            minHeightZero
            fullWidth
          >
            {selectedModelID ? (
              <ThemedButton
                data-element-id="models-back-button"
                theme="transparent"
                size="size10"
                className="@[780px]:hidden flex w-fit shrink-0 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25"
                onClick={() => {
                  setSelectedModelID(null);
                }}
              >
                <span>←</span>
                <span>
                  <Trans id="TRmeuY" /* Back to model list */ />
                </span>
              </ThemedButton>
            ) : null}
            {managed ? null : (
              <aside
                className={joinClassNames(
                  "w-full lg:w-[290px] -mt-2 pt-2 flex-shrink-0 sticky -top-6 z-20 bg-white dark:bg-[--main-dark-color] lg:static lg:z-auto lg:bg-transparent dark:lg:bg-transparent",
                  selectedModelID ? "hidden @[780px]:block" : "",
                )}
              >
                <ProviderSettingsProviderList
                  providers={$10}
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
            <Row
              gap="6"
              className="flex-grow"
              minHeightZero
              fullWidth
              align="none"
            >
              <Column
                fullWidth
                fullHeight
                shrinkNone
                className={joinClassNames(
                  "@[780px]:w-[320px]",
                  selectedModelID ? "@[780px]:flex hidden" : "",
                )}
              >
                <ModelList
                  selectedModelID={selectedModelID}
                  onModelSelected={(event) => setSelectedModelID(event.id)}
                  defaultModel={defaultModel}
                  allModels={getTotal[selectedProviderID] || []}
                  onUpdateInstalledModelsOrder={(event) => {
                    setUserInstalledModelIDs(event);
                  }}
                  onToggleModelInstalled={({ modelID, enabled }) => {
                    setUserInstalledModelIDs(
                      (previousUserInstalledModelIDs) => {
                        const filtered = previousUserInstalledModelIDs.filter(
                          (previousUserInstalledModelID) =>
                            previousUserInstalledModelID !== modelID,
                        );
                        return enabled ? [modelID, ...filtered] : filtered;
                      },
                    );
                  }}
                  onDeleteModels={(event) => {
                    const set = new Set(event);
                    setCustomModels((previousCustomModels) =>
                      previousCustomModels.filter(
                        (previousCustomModel) =>
                          !set.has(previousCustomModel.id),
                      ),
                    );
                    if (set.has(selectedModelID)) {
                      setSelectedModelID(null);
                    }
                  }}
                  showMoreActionButtons={
                    !managed && selectedProviderID === "all"
                  }
                  showToggleInstalled={!managed}
                  showModelSettingIndicators={true}
                  modelsWithCustomParams={modelsWithCustomParams}
                  key={selectedProviderID}
                />
              </Column>
              {selectedModelID ? (
                <ModelDetails
                  modelID={selectedModelID}
                  onEdit={() => {
                    setCustomModel(
                      customModels.find(
                        (customModel) => customModel.id === selectedModelID,
                      ),
                    );
                  }}
                  onDelete={() => {
                    setCustomModels((previousCustomModels) =>
                      previousCustomModels.filter(
                        (previousCustomModel) =>
                          previousCustomModel.id !== selectedModelID,
                      ),
                    );
                    setSelectedModelID(null);
                  }}
                  onSetDefault={() => {
                    if (selectedModelID) {
                      setDefaultModel(selectedModelID);
                      setUserInstalledModelIDs(
                        (previousUserInstalledModelIDs) =>
                          previousUserInstalledModelIDs.includes(
                            selectedModelID,
                          )
                            ? previousUserInstalledModelIDs
                            : [
                                ...previousUserInstalledModelIDs,
                                selectedModelID,
                              ],
                      );
                    }
                  }}
                  onToggleMultiDefault={() => {
                    if (
                      Array.isArray(defaultModel) &&
                      defaultModel.includes(selectedModelID)
                    )
                      setDefaultModel((previousDefaultModel) => {
                        if (Array.isArray(previousDefaultModel)) {
                          const filtered = previousDefaultModel.filter(
                            (item) => item !== selectedModelID,
                          );
                          return filtered.length === 0
                            ? [defaultModelId]
                            : filtered;
                        }
                        return defaultModelId;
                      });
                    else {
                      setDefaultModel((previousDefaultModel) =>
                        Array.isArray(previousDefaultModel)
                          ? [...previousDefaultModel, selectedModelID]
                          : [previousDefaultModel, selectedModelID],
                      );
                      setUserInstalledModelIDs(
                        (previousUserInstalledModelIDs) =>
                          previousUserInstalledModelIDs.includes(
                            selectedModelID,
                          )
                            ? previousUserInstalledModelIDs
                            : [
                                ...previousUserInstalledModelIDs,
                                selectedModelID,
                              ],
                      );
                    }
                  }}
                  isDefault={
                    Array.isArray(defaultModel)
                      ? defaultModel.includes(selectedModelID)
                      : defaultModel === selectedModelID
                  }
                  multiModelsSelected={
                    Array.isArray(defaultModel) && defaultModel.length > 1
                  }
                  onDuplicate={() => {
                    const found = customModels.find(
                      (customModel) => customModel.id === selectedModelID,
                    );
                    const replaced = found.title.replace(
                      / copy( \(\d+\))?$/,
                      "",
                    );
                    let number = 0;
                    customModels.forEach((customModel) => {
                      const match = customModel.title.match(
                        RegExp(`^${replaced} copy(?: \\((\\d+)\\))?$`),
                      );
                      if (match) {
                        const copyNumber = match[1]
                          ? parseInt(match[1], 10)
                          : 1;
                        number = Math.max(number, copyNumber);
                      }
                    });
                    const lastCopyNumber = number;
                    const text =
                      lastCopyNumber === 0
                        ? `${replaced} copy`
                        : `${replaced} copy (${lastCopyNumber + 1})`;
                    const options = {
                      ...cloneValue(found),
                      title: text,
                      id: uuidv4(),
                    };
                    setCustomModels([...customModels, options]);
                    setSelectedModelID(options.id);
                    if (modelsSettings[found.id]) {
                      setModelsSettings((previousModelsSettings) => ({
                        ...previousModelsSettings,
                        [options.id]: {
                          ...previousModelsSettings?.[found.id],
                        },
                      }));
                    }
                  }}
                  modelInfo={allModels.find(
                    (allModel) => allModel.id === selectedModelID,
                  )}
                  showModelPricing={!managed}
                  enforceDefaultModel={enforceDefaultModel}
                  extraTabs={
                    isChatFeatureEnabledResult2
                      ? [
                          {
                            id: "parameters",
                            label: i18n._({
                              id: "F18WP3" /* Parameters */,
                            }),
                            hasIndicator:
                              modelsWithCustomParams.includes(selectedModelID),
                            content: (
                              <ModelInfoView
                                modelInfo={getModelInfo(selectedModelID)}
                              />
                            ),
                          },
                        ]
                      : []
                  }
                  key={selectedModelID}
                />
              ) : (
                <Stack
                  hidden
                  className="@[780px]:flex flex-col"
                  align="center"
                  justify="center"
                  gap="2"
                  fullWidth
                  mx="auto"
                >
                  <div className="w-20 aspect-square dark:opacity-80">
                    <img src="/assets/modellist-icon.webp" />
                  </div>
                  <Paragraph tone="soft" scale="xs" antialiased>
                    <Trans
                      id="yJwuqX" /* Select a model to view its settings */
                    />
                  </Paragraph>
                </Stack>
              )}
            </Row>
          </Column>
        ) : null}
        {selectedTab?.id !== "api-keys" || managed ? null : (
          <div className="max-w-3xl">
            <ProviderSettings
              isAPIKeyOptional={serverHostConfig?.isAPIKeyOptional}
            />
          </div>
        )}
        {selectedTab?.id === "global-settings" ? (
          <div className="sm:px-4 sm:h-full sm:overflow-y-auto custom-scrollbar">
            <GlobalModelSettings />
          </div>
        ) : null}
      </Column>
      <AppDialog
        data-element-id="models-add-custom-model-dialog"
        position="top"
        open={isAppDialogOpen}
        setOpen={_}
        showCloseButton={false}
        max2={true}
      >
        <CustomModelEditor
          onAdd={(event) => {
            setCustomModels([...customModels, ...event]);
            setUserInstalledModelIDs((previousUserInstalledModelIDs) => [
              ...event.map((item) => item.id),
              ...previousUserInstalledModelIDs,
            ]);
          }}
          links={serverHostConfig?.links}
          onClose={() => _(false)}
          showIconInput={true}
          showPricingInput={true}
          showClaudeBedrockOption={false}
        />
      </AppDialog>
      <AppDialog
        data-element-id="models-edit-custom-model-dialog"
        position="top"
        open={customModel !== null}
        setOpen={() => setCustomModel(null)}
        showCloseButton={false}
        max2={true}
      >
        {customModel ? (
          <div>
            <CustomModelEditor
              customModel={customModel}
              onUpdate={(event) => {
                setCustomModels((previousCustomModels) =>
                  [...previousCustomModels].map((item) =>
                    item.id === event.id ? event : item,
                  ),
                );
              }}
              links={serverHostConfig?.links}
              onClose={() => setCustomModel(null)}
              showIconInput={true}
              showPricingInput={true}
              showClaudeBedrockOption={false}
            />
          </div>
        ) : null}
      </AppDialog>
    </ContainerBox>
  );
}
