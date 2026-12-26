import { DefaultModelBadge } from "./DefaultModelBadge.jsx";
import { ModelEditButtons } from "./ModelEditButtons.jsx";
import { ModelJson } from "./ModelJson.jsx";
import { SetDefaultModelButtons } from "./SetDefaultModelButtons.jsx";
import { ModelSpecifications } from "./ModelSpecifications.jsx";

import { TabBar } from "../../shared/ui/TabBar.jsx";

import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";

import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";

import { DefaultCard, PricingSection } from "./ModelDetailsCardElements.jsx";

export function ModelDetailsCard({
  modelInfo,
  isDefault,
  onEdit,
  translate,
  isDuplicating,
  updateModelSettingLoading,
  duplicateModel,
  onDelete,
  canSetAsDefault,
  onSetDefault,
  showAddMultipleModelsAsDefault,
  multiModelsSelected,
  onToggleMultiDefault,
  tabList,
  selectedTab,
  setSelectedTab,
  showModelPricing,
  modelPricingEntry,
  capabilities,
  providerToolDetails,
  setShowMore,
  showMore,
  extraTabs,
}) {
  return (
    <DefaultCard>
      <Stack px="4" antialiased>
        <WrappingRow align="center" justify="between" gap="4">
          <Row justify="start" gap="2">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="rounded-small"
            />
            <Row gap="2">
              <Text scale="sm" className="sm:text-base" weight="semibold">
                {modelInfo.title}
              </Text>
              {isDefault ? <DefaultModelBadge /> : null}
            </Row>
          </Row>
          <Row gap="1">
            {modelInfo.source || modelInfo.system ? null : (
              <ModelEditButtons
                onEdit={onEdit}
                onDuplicate={duplicateModel}
                onDelete={onDelete}
                disabled={isDuplicating || updateModelSettingLoading}
                translate={translate}
              />
            )}
            <SetDefaultModelButtons
              canSetAsDefault={canSetAsDefault}
              onSetDefault={onSetDefault}
              showAddMultipleModelsAsDefault={showAddMultipleModelsAsDefault}
              isDuplicating={isDuplicating}
              updateModelSettingLoading={updateModelSettingLoading}
              translate={translate}
              multiModelsSelected={multiModelsSelected}
              onToggleMultiDefault={onToggleMultiDefault}
              isDefault={isDefault}
            />
          </Row>
        </WrappingRow>
        <TabBar
          data-element-id="models-detail-tab-list"
          tabList={tabList}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabled={isDuplicating || updateModelSettingLoading}
        />
      </Stack>
      <PricingSection>
        {selectedTab?.id === "overview" ? (
          <Column gap="4">
            {modelInfo.details ? (
              <Text as="div" scale="sm" tone="body">
                {modelInfo.details}
              </Text>
            ) : null}
            <Stack textSize="sm">
              <ModelSpecifications
                translate={translate}
                modelInfo={modelInfo}
                showModelPricing={showModelPricing}
                modelPricingEntry={modelPricingEntry}
                capabilities={capabilities}
                providerToolDetails={providerToolDetails}
                setShowMore={setShowMore}
                showMore={showMore}
              />
              {showMore ? <ModelJson modelInfo={modelInfo} translate={translate} /> : null}
            </Stack>
          </Column>
        ) : null}
        {extraTabs.map((extraTab) =>
          selectedTab?.id === extraTab.id ? <div key={extraTab.id}>{extraTab.content}</div> : null,
        )}
      </PricingSection>
    </DefaultCard>
  );
}
