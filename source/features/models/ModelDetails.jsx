import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ModelDetailsCard } from "./ModelDetailsCard.jsx";
import { providerToolDefinitions } from "../providers/providerTools.js";
import { modelPricing } from "./catalog/modelPricingTable.js";
import { describeModelCapabilities } from "./modelCapabilities.js";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

export function ModelDetails({
  onEdit,
  onDelete,
  onSetDefault,
  onToggleMultiDefault,
  onDuplicate,
  modelInfo,
  extraTabs = [],
  updateModelSettingLoading = false,
  showModelPricing = true,
  enforceDefaultModel = false,
  isDefault,
  multiModelsSelected,
  showAddMultipleModelsAsDefault = true,
}) {
  const { _ } = useLingui();
  const tabList = [
    {
      id: "overview",
      label: _({
        id: "6_dCYd" /* Overview */,
      }),
    },
    ...extraTabs.map(({ id, label, hasIndicator }) => ({
      id,
      label,
      hasIndicator,
    })),
  ];
  const [selectedTab, setSelectedTab] = useState(tabList[0]);
  const [showMore, setShowMore] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);
  if (!modelInfo) return null;
  const duplicateModel = async () => {
    setIsDuplicating(true);
    await onDuplicate();
    setIsDuplicating(false);
  };
  const modelPricingEntry = modelPricing[modelInfo?.id] || {};
  const capabilities = describeModelCapabilities(modelInfo, _);
  const providerToolDetails = (modelInfo?.providerTools || [])
    .map((providerTool) =>
      providerToolDefinitions.find(
        (providerToolDefinition) => providerToolDefinition.id === providerTool,
      ),
    )
    .filter(Boolean);
  if (isDuplicating)
    return (
      <CenteredRow fullWidth fullHeight>
        <LoadingSpinner />
      </CenteredRow>
    );
  const canSetAsDefault = !enforceDefaultModel && !(isDefault && !multiModelsSelected);
  return (
    <ModelDetailsCard
      modelInfo={modelInfo}
      isDefault={isDefault}
      onEdit={onEdit}
      translate={_}
      isDuplicating={isDuplicating}
      updateModelSettingLoading={updateModelSettingLoading}
      duplicateModel={duplicateModel}
      onDelete={onDelete}
      canSetAsDefault={canSetAsDefault}
      onSetDefault={onSetDefault}
      showAddMultipleModelsAsDefault={showAddMultipleModelsAsDefault}
      multiModelsSelected={multiModelsSelected}
      onToggleMultiDefault={onToggleMultiDefault}
      tabList={tabList}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      showModelPricing={showModelPricing}
      modelPricingEntry={modelPricingEntry}
      capabilities={capabilities}
      providerToolDetails={providerToolDetails}
      setShowMore={setShowMore}
      showMore={showMore}
      extraTabs={extraTabs}
    />
  );
}
