import { Stack } from "../../shared/ui/Stack.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ModelsTabIntroduction } from "./ModelsTabContentElements.jsx";
import { TabBar } from "../../shared/ui/TabBar.jsx";

/** Title, "Add custom model" button and the tabs of the models page. */
export function ModelsTabHeader({
  areCustomModelsEnabled,
  setIsAddModelDialogOpen,
  tabList,
  selectedTab,
  setSelectedTab,
}) {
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
