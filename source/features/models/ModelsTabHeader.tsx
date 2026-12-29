import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { TabBar } from "../../shared/ui/TabBar.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ModelsTabHeaderProps {
  areCustomModelsEnabled: boolean;
  setIsAddModelDialogOpen: Dispatch<SetStateAction<boolean>>;
  tabList: { id: string; label: string }[];
  selectedTab: { id: string; label: string };
  setSelectedTab: Dispatch<SetStateAction<{ id: string; label: string }>>;
}

/** Title, "Add custom model" button and the tabs of the models page. */
export function ModelsTabHeader({
  areCustomModelsEnabled,
  setIsAddModelDialogOpen,
  tabList,
  selectedTab,
  setSelectedTab,
}: ModelsTabHeaderProps) {
  return (
    <div className="space-y-2">
      <div>
        <div className="flex justify-between items-start gap-2 ps-2">
          <div>
            <h2 className="text-3xl font-bold">
              <Trans id="Models" />
            </h2>
          </div>
          <div>
            {areCustomModelsEnabled ? (
              <ThemedButton
                onClick={() => setIsAddModelDialogOpen(true)}
                data-element-id="add-custom-model-button"
                className="whitespace-nowrap"
              >
                <span>
                  <Trans id="Add custom model" />
                </span>
              </ThemedButton>
            ) : null}
          </div>
        </div>
        <div className="text-slate-600 dark:text-slate-400 text-sm mt-2 sm:mt-0 ps-2">
          <Trans id="Manage your models and add custom models" />
        </div>
      </div>
      <TabBar
        data-element-id="models-tab-list"
        tabList={tabList}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
    </div>
  );
}
