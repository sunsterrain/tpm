import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ModelDetailsCard } from "./ModelDetailsCard.tsx";
import { providerToolDefinitions } from "../providers/providerTools.ts";
import { modelPricing } from "./catalog/modelPricingTable.ts";
import { describeModelCapabilities } from "./modelCapabilities.ts";
import { useLingui } from "@lingui/react";
import { useState, type MouseEvent, type MouseEventHandler } from "react";

import type { Model } from "../../shared/types";

interface ModelDetailsProps {
  onEdit: MouseEventHandler<HTMLButtonElement>;
  onDelete: () => void;
  onSetDefault: (event: MouseEvent<any>) => void;
  onToggleMultiDefault: MouseEventHandler<HTMLButtonElement>;
  onDuplicate: () => void;
  modelInfo: Model;
  extraTabs?: any;
  updateModelSettingLoading?: boolean;
  showModelPricing?: boolean;
  enforceDefaultModel?: boolean;
  isDefault: boolean;
  multiModelsSelected: boolean;
  showAddMultipleModelsAsDefault?: boolean;
  modelID?: string | null | undefined;
}

interface LocalInput {
  id: string;
  label: string;
  hasIndicator: boolean;
}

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
}: ModelDetailsProps) {
  const { _: translate } = useLingui();
  const tabList = [
    {
      id: "overview",
      label: translate("Overview"),
    },
    ...extraTabs!.map(({ id, label, hasIndicator }: LocalInput) => ({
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
  const capabilities = describeModelCapabilities(modelInfo, translate);
  const providerToolDetails = (modelInfo?.providerTools || [])
    .map((providerTool) =>
      providerToolDefinitions.find(
        (providerToolDefinition) => providerToolDefinition.id === providerTool,
      ),
    )
    .filter(Boolean);
  if (isDuplicating)
    return (
      <div className="flex items-center justify-center w-full h-full">
        <LoadingSpinner />
      </div>
    );
  const canSetAsDefault = !enforceDefaultModel && !(isDefault && !multiModelsSelected);
  return (
    <ModelDetailsCard
      modelInfo={modelInfo}
      isDefault={isDefault}
      onEdit={onEdit}
      translate={translate}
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
