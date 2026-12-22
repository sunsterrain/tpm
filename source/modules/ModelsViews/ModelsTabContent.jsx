import { TabBar } from "../ui/TabBar.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ProviderSettingsProviderListView } from "../ModelsParts/ProviderSettingsProviderListView.jsx";
import { ModelList } from "../ModelsParts/ModelList.jsx";
import { ModelDetails } from "../ModelsParts/ModelDetails.jsx";
import { NewSystemInstructionView } from "../ModelsParts/NewSystemInstructionView.jsx";
import { CustomModelEditor } from "../ModelsParts/CustomModelEditor.jsx";
import { Trans } from "@lingui/react";
import {
  joinClassNames,
  defaultModelId,
  cloneValue,
} from "../ChatUtilities.jsx";
import { uuidv4 } from "../state/UuidUtilities.jsx";
import { i18n } from "@lingui/core";
import { ProviderSettings } from "../ProviderSettings.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function ModelsTabContent({
  H: H10,
  _,
  b: value,
  selectedTab,
  setSelectedTab,
  selectedModelID,
  setSelectedModelID,
  i: value2,
  $: $10,
  selectedProviderID,
  setSelectedProviderID,
  Q: Q10,
  X: X10,
  providerSettings,
  checkProviderConfigured,
  et: et2,
  ee: ee2,
  defaultModel2,
  q: value3,
  setUserInstalledModelIDs,
  setCustomModels,
  G: G10,
  setCustomModel,
  customModels,
  setDefaultModel2,
  modelsSettings2,
  setModelsSettings2,
  allModels,
  J: J10,
  V: V10,
  ModelInfoView,
  getModelInfo,
  serverHostConfig,
  U: U10,
  customModel,
}) {
  return (
    <Stack
      data-element-id="models-tab-content"
      container
      pt="6"
      pb="4"
      px="4"
      className="h-[calc(100svh-var(--workspace-height))] sm:h-[100svh]"
      overflow="auto"
    >
      <Stack gap="4" layout="column" className="sm:h-full">
        <Stack space="2">
          <div>
            <Stack
              layout="row"
              align="start"
              justify="between"
              gap="2"
              className="ps-2"
            >
              <div>
                <Text as="h2" scale="xl3" weight="bold">
                  <Trans id="__nm2_" />
                </Text>
              </div>
              <div>
                {H10 ? (
                  <ThemedButton
                    onClick={() => _(true)}
                    data-element-id="add-custom-model-button"
                    className="whitespace-nowrap"
                  >
                    <span>
                      <Trans id="QafHeA" />
                    </span>
                  </ThemedButton>
                ) : null}
              </div>
            </Stack>
            <div className="text-slate-600 dark:text-slate-400 text-sm ps-2 sm:mt-0 mt-2">
              <Trans id="V7tkSw" />
            </div>
          </div>
          <TabBar
            data-element-id="models-tab-list"
            tabList={value}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        </Stack>
        {selectedTab?.id === "model-list" ? (
          <Stack
            layout="column"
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
                  <Trans id="TRmeuY" />
                </span>
              </ThemedButton>
            ) : null}
            {value2 ? null : (
              <aside
                className={joinClassNames(
                  "w-full lg:w-[290px] -mt-2 pt-2 flex-shrink-0 sticky -top-6 z-20 bg-white dark:bg-[--main-dark-color] lg:static lg:z-auto lg:bg-transparent dark:lg:bg-transparent",
                  selectedModelID ? "hidden @[780px]:block" : "",
                )}
              >
                <ProviderSettingsProviderListView
                  providers={$10}
                  selectedProviderID={selectedProviderID}
                  onSelectProvider={setSelectedProviderID}
                  modelsCountByProviderID={Q10}
                  installedModelsCountByProviderID={X10}
                  settingsByProviderID={providerSettings}
                  checkProviderConfigured={checkProviderConfigured}
                  showConfig={true}
                  onPatchSettings={et2}
                  onTestSettings={ee2}
                />
              </aside>
            )}
            <Stack
              layout="row"
              gap="6"
              className="flex-grow"
              minHeightZero
              fullWidth
            >
              <div
                className={joinClassNames(
                  selectedModelID ? "@[780px]:flex hidden" : "",
                  "w-full @[780px]:w-[320px] flex-shrink-0 flex flex-col h-full",
                )}
              >
                <ModelList
                  selectedModelID={selectedModelID}
                  onModelSelected={(event) => setSelectedModelID(event.id)}
                  defaultModel={defaultModel2}
                  allModels={value3[selectedProviderID] || []}
                  onUpdateInstalledModelsOrder={(event) => {
                    setUserInstalledModelIDs(event);
                  }}
                  onToggleModelInstalled={({ modelID, enabled }) => {
                    setUserInstalledModelIDs(
                      (previousUserInstalledModelIDs) => {
                        let filtered = previousUserInstalledModelIDs.filter(
                          (previousUserInstalledModelID) =>
                            previousUserInstalledModelID !== modelID,
                        );
                        return enabled ? [modelID, ...filtered] : filtered;
                      },
                    );
                  }}
                  onDeleteModels={(event) => {
                    let set = new Set(event);
                    setCustomModels((previousCustomModels) =>
                      previousCustomModels.filter(
                        (previousCustomModel) =>
                          !set.has(previousCustomModel.id),
                      ),
                    );
                    set.has(selectedModelID) && setSelectedModelID(null);
                  }}
                  showMoreActionButtons={
                    !value2 && "all" === selectedProviderID
                  }
                  showToggleInstalled={!value2}
                  showModelSettingIndicators={true}
                  modelsWithCustomParams={G10}
                  key={selectedProviderID}
                />
              </div>
              {selectedModelID ? (
                <ModelDetails
                  modelID={selectedModelID}
                  onEdit={() => {
                    setCustomModel(
                      customModels.find(
                        (customModel2) => customModel2.id === selectedModelID,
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
                      setDefaultModel2(selectedModelID);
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
                      Array.isArray(defaultModel2) &&
                      defaultModel2.includes(selectedModelID)
                    )
                      setDefaultModel2((previousDefaultModel2) => {
                        if (Array.isArray(previousDefaultModel2)) {
                          let filtered = previousDefaultModel2.filter(
                            (item) => item !== selectedModelID,
                          );
                          return 0 === filtered.length
                            ? [defaultModelId]
                            : filtered;
                        }
                        return defaultModelId;
                      });
                    else {
                      setDefaultModel2((previousDefaultModel2) =>
                        Array.isArray(previousDefaultModel2)
                          ? [...previousDefaultModel2, selectedModelID]
                          : [previousDefaultModel2, selectedModelID],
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
                    Array.isArray(defaultModel2)
                      ? defaultModel2.includes(selectedModelID)
                      : defaultModel2 === selectedModelID
                  }
                  multiModelsSelected={
                    Array.isArray(defaultModel2) && defaultModel2.length > 1
                  }
                  onDuplicate={() => {
                    let text,
                      number,
                      found = customModels.find(
                        (customModel2) => customModel2.id === selectedModelID,
                      ),
                      replaced = found.title.replace(/ copy( \(\d+\))?$/, ""),
                      value4 =
                        ((number = 0),
                        customModels.forEach((customModel2) => {
                          let match = customModel2.title.match(
                            RegExp(`^${replaced} copy(?: \\((\\d+)\\))?$`),
                          );
                          if (match) {
                            let number2 = match[1] ? parseInt(match[1], 10) : 1;
                            number = Math.max(number, number2);
                          }
                        }),
                        number);
                    text =
                      0 === value4
                        ? `${replaced} copy`
                        : `${replaced} copy (${value4 + 1})`;
                    let options = {
                      ...cloneValue(found),
                      title: text,
                      id: uuidv4(),
                    };
                    setCustomModels([...customModels, options]);
                    setSelectedModelID(options.id);
                    modelsSettings2[found.id] &&
                      setModelsSettings2((previousModelsSettings2) => ({
                        ...previousModelsSettings2,
                        [options.id]: {
                          ...previousModelsSettings2?.[found.id],
                        },
                      }));
                  }}
                  modelInfo={allModels.find(
                    (allModel) => allModel.id === selectedModelID,
                  )}
                  showModelPricing={!value2}
                  enforceDefaultModel={J10}
                  extraTabs={
                    V10
                      ? [
                          {
                            id: "parameters",
                            label: i18n._({
                              id: "F18WP3",
                            }),
                            hasIndicator: G10.includes(selectedModelID),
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
                  <Text
                    as="p"
                    className="text-slate-500"
                    scale="xs"
                    antialiased
                    extraClassName="dark:text-slate-400"
                  >
                    <Trans id="yJwuqX" />
                  </Text>
                </Stack>
              )}
            </Stack>
          </Stack>
        ) : null}
        {selectedTab?.id !== "api-keys" || value2 ? null : (
          <div className="max-w-3xl">
            <ProviderSettings
              isAPIKeyOptional={serverHostConfig?.isAPIKeyOptional}
            />
          </div>
        )}
        {selectedTab?.id === "global-settings" ? (
          <div className="sm:px-4 sm:h-full sm:overflow-y-auto custom-scrollbar">
            <NewSystemInstructionView />
          </div>
        ) : null}
      </Stack>
      <AppDialog
        data-element-id="models-add-custom-model-dialog"
        position="top"
        open={U10}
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
        open={null !== customModel}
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
    </Stack>
  );
}
