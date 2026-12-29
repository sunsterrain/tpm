import { Stack } from "../../shared/ui/Stack.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ModelsTabIntroduction } from "./ModelsTabContentElements.tsx";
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
    <Stack space="2">
      <div>
        <SplitRow align="start" gap="2" ps="2">
          <div>
            <Heading scale="xl3" weight="bold">
              <Trans id="__nm2_" /* Models */ />
            </Heading>
          </div>
          <div>
            {areCustomModelsEnabled ? (
              <ThemedButton
                onClick={() => setIsAddModelDialogOpen(true)}
                data-element-id="add-custom-model-button"
                nowrap
              >
                <span>
                  <Trans id="QafHeA" /* Add custom model */ />
                </span>
              </ThemedButton>
            ) : null}
          </div>
        </SplitRow>
        <ModelsTabIntroduction>
          <Trans id="V7tkSw" /* Manage your models and add custom models */ />
        </ModelsTabIntroduction>
      </div>
      <TabBar
        data-element-id="models-tab-list"
        tabList={tabList}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
      />
    </Stack>
  );
}
