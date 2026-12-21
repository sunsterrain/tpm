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
export function renderModelsTabContent({
  H,
  _,
  b,
  selectedTab,
  setSelectedTab,
  selectedModelID,
  setSelectedModelID,
  i,
  $,
  selectedProviderID,
  setSelectedProviderID,
  Q,
  X,
  providerSettings,
  checkProviderConfigured,
  et,
  ee,
  defaultModel2,
  q,
  setUserInstalledModelIDs,
  setCustomModels,
  G,
  setCustomModel,
  customModels,
  setDefaultModel2,
  modelsSettings2,
  setModelsSettings2,
  allModels,
  J,
  V,
  ModelInfoView,
  getModelInfo,
  serverHostConfig,
  U,
  customModel,
}) {
  return (
    <div
      data-element-id="models-tab-content"
      className="@container pt-6 pb-4 px-4 h-[calc(100svh-var(--workspace-height))] sm:h-[100svh] overflow-auto"
    >
      <div className="gap-4 flex flex-col sm:h-full">
        <div className="space-y-2">
          <div>
            <div className="flex items-start justify-between gap-2 ps-2">
              <div>
                <h2 className="text-3xl font-bold">
                  <Trans id="__nm2_" />
                </h2>
              </div>
              <div>
                {H ? (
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
            </div>
            <div className="text-slate-600 dark:text-slate-400 text-sm ps-2 sm:mt-0 mt-2">
              <Trans id="V7tkSw" />
            </div>
          </div>
          <TabBar
            data-element-id="models-tab-list"
            tabList={b}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        </div>
        {selectedTab?.id === "model-list" ? (
          <div className="flex flex-col lg:flex-row flex-grow gap-6 min-h-0 w-full">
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
            {i ? null : (
              <aside
                className={joinClassNames(
                  "w-full lg:w-[290px] -mt-2 pt-2 flex-shrink-0 sticky -top-6 z-20 bg-white dark:bg-[--main-dark-color] lg:static lg:z-auto lg:bg-transparent dark:lg:bg-transparent",
                  selectedModelID ? "hidden @[780px]:block" : "",
                )}
              >
                <ProviderSettingsProviderListView
                  providers={$}
                  selectedProviderID={selectedProviderID}
                  onSelectProvider={setSelectedProviderID}
                  modelsCountByProviderID={Q}
                  installedModelsCountByProviderID={X}
                  settingsByProviderID={providerSettings}
                  checkProviderConfigured={checkProviderConfigured}
                  showConfig={true}
                  onPatchSettings={et}
                  onTestSettings={ee}
                />
              </aside>
            )}
            <div className="flex gap-6 flex-grow min-h-0 w-full">
              <div
                className={joinClassNames(
                  selectedModelID ? "@[780px]:flex hidden" : "",
                  "w-full @[780px]:w-[320px] flex-shrink-0 flex flex-col h-full",
                )}
              >
                <ModelList
                  selectedModelID={selectedModelID}
                  onModelSelected={(e) => setSelectedModelID(e.id)}
                  defaultModel={defaultModel2}
                  allModels={q[selectedProviderID] || []}
                  onUpdateInstalledModelsOrder={(e) => {
                    setUserInstalledModelIDs(e);
                  }}
                  onToggleModelInstalled={({ modelID, enabled }) => {
                    setUserInstalledModelIDs((s) => {
                      let a = s.filter((t) => t !== modelID);
                      return enabled ? [modelID, ...a] : a;
                    });
                  }}
                  onDeleteModels={(e) => {
                    let t = new Set(e);
                    setCustomModels((e) => e.filter((e) => !t.has(e.id)));
                    t.has(selectedModelID) && setSelectedModelID(null);
                  }}
                  showMoreActionButtons={!i && "all" === selectedProviderID}
                  showToggleInstalled={!i}
                  showModelSettingIndicators={true}
                  modelsWithCustomParams={G}
                  key={selectedProviderID}
                />
              </div>
              {selectedModelID ? (
                <ModelDetails
                  modelID={selectedModelID}
                  onEdit={() => {
                    setCustomModel(
                      customModels.find((e) => e.id === selectedModelID),
                    );
                  }}
                  onDelete={() => {
                    setCustomModels((e) =>
                      e.filter((e) => e.id !== selectedModelID),
                    );
                    setSelectedModelID(null);
                  }}
                  onSetDefault={() => {
                    if (selectedModelID) {
                      setDefaultModel2(selectedModelID);
                      setUserInstalledModelIDs((e) =>
                        e.includes(selectedModelID)
                          ? e
                          : [...e, selectedModelID],
                      );
                    }
                  }}
                  onToggleMultiDefault={() => {
                    if (
                      Array.isArray(defaultModel2) &&
                      defaultModel2.includes(selectedModelID)
                    )
                      setDefaultModel2((e) => {
                        if (Array.isArray(e)) {
                          let t = e.filter((e) => e !== selectedModelID);
                          return 0 === t.length ? [defaultModelId] : t;
                        }
                        return defaultModelId;
                      });
                    else {
                      setDefaultModel2((e) =>
                        Array.isArray(e)
                          ? [...e, selectedModelID]
                          : [e, selectedModelID],
                      );
                      setUserInstalledModelIDs((e) =>
                        e.includes(selectedModelID)
                          ? e
                          : [...e, selectedModelID],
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
                    let e,
                      t,
                      s = customModels.find((e) => e.id === selectedModelID),
                      a = s.title.replace(/ copy( \(\d+\))?$/, ""),
                      l =
                        ((t = 0),
                        customModels.forEach((e) => {
                          let s = e.title.match(
                            RegExp(`^${a} copy(?: \\((\\d+)\\))?$`),
                          );
                          if (s) {
                            let e = s[1] ? parseInt(s[1], 10) : 1;
                            t = Math.max(t, e);
                          }
                        }),
                        t);
                    e = 0 === l ? `${a} copy` : `${a} copy (${l + 1})`;
                    let i = {
                      ...cloneValue(s),
                      title: e,
                      id: uuidv4(),
                    };
                    setCustomModels([...customModels, i]);
                    setSelectedModelID(i.id);
                    modelsSettings2[s.id] &&
                      setModelsSettings2((e) => ({
                        ...e,
                        [i.id]: {
                          ...e?.[s.id],
                        },
                      }));
                  }}
                  modelInfo={allModels.find((e) => e.id === selectedModelID)}
                  showModelPricing={!i}
                  enforceDefaultModel={J}
                  extraTabs={
                    V
                      ? [
                          {
                            id: "parameters",
                            label: i18n._({
                              id: "F18WP3",
                            }),
                            hasIndicator: G.includes(selectedModelID),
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
                <div className="hidden @[780px]:flex flex-col items-center justify-center gap-2 w-full mx-auto">
                  <div className="w-20 aspect-square dark:opacity-80">
                    <img src="/assets/modellist-icon.webp" />
                  </div>
                  <p className="text-slate-500 text-xs antialiased dark:text-slate-400">
                    <Trans id="yJwuqX" />
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
        {selectedTab?.id !== "api-keys" || i ? null : (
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
      </div>
      <AppDialog
        data-element-id="models-add-custom-model-dialog"
        position="top"
        open={U}
        setOpen={_}
        showCloseButton={false}
        max2={true}
      >
        <CustomModelEditor
          onAdd={(e) => {
            setCustomModels([...customModels, ...e]);
            setUserInstalledModelIDs((t) => [...e.map((e) => e.id), ...t]);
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
              onUpdate={(e) => {
                setCustomModels((t) =>
                  [...t].map((t) => (t.id === e.id ? e : t)),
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
    </div>
  );
}
