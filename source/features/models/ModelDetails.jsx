import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ClockHistoryIcon } from "../../shared/icons/ClockHistoryIcon.jsx";
import { RadialIndicatorIcon } from "../../shared/icons/RadialIndicatorIcon.jsx";
import { PlayIcon } from "../../shared/icons/PlayIcon.jsx";
import { UserOutlineIcon } from "../../shared/icons/UserOutlineIcon.jsx";
import { EyeIcon } from "../../shared/icons/EyeIcon.jsx";
import { PuzzlePieceIcon } from "../../shared/icons/PuzzlePieceIcon.jsx";
import { HistoryRefreshIcon } from "../../shared/icons/HistoryRefreshIcon.jsx";
import { ArrowUpIcon } from "../../shared/icons/ArrowUpIcon.jsx";
import { ModelDetailsCard } from "./ModelDetailsCard.jsx";
import { AddCircleDashedIcon } from "../../shared/icons/AddCircleDashedIcon.jsx";
import { providerToolDefinitions } from "../providers/providerTools.js";
import { modelPricing } from "./catalog/modelPricingTable.js";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { ModelDetailsBackIcon } from "./ModelDetailsBackIcon.jsx";

function ModelPriceIcon({ id }) {
  if (id === "input_price") return <ModelDetailsBackIcon />;
  if (id === "output_price")
    return <ArrowUpIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
  if (id === "cache_read_price")
    return <HistoryRefreshIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
  if (id === "cache_creation_price")
    return <AddCircleDashedIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />;
  return null;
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
  const [isCopied, setIsCopied] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isDuplicating, setIsDuplicating] = useState(false);
  if (!modelInfo) return null;
  const duplicateModel = async () => {
    setIsDuplicating(true);
    await onDuplicate();
    setIsDuplicating(false);
  };
  const modelPricingEntry = modelPricing[modelInfo?.id] || {};
  const renderPrice = ({ price, label, tooltip, id }) => (
    <InlineRow
      gap="1"
      cursor="default"
      className={
        tooltip ? "underline underline-offset-2 decoration-dashed decoration-slate-400" : ""
      }
      data-tooltip-id="global"
      data-tooltip-content={label + (tooltip ? ` (${tooltip})` : "")}
    >
      <ModelPriceIcon id={id} />
      <span>${price}</span>
    </InlineRow>
  );
  const capabilities = [
    {
      label: _({
        id: "ohUJJM" /* Plugins */,
      }),
      isSupported: modelInfo?.pluginSupported,
      icon: PuzzlePieceIcon,
    },
    {
      label: _({
        id: "KMO2YP" /* Vision */,
      }),
      isSupported: modelInfo?.visionSupported,
      icon: EyeIcon,
    },
    {
      label: _({
        id: "g0_9nA" /* Prompt caching */,
      }),
      isSupported: modelInfo?.promptCachingSupported,
      icon: HistoryRefreshIcon,
    },
    {
      label: _({
        id: "n39nZ6" /* System role */,
      }),
      isSupported: modelInfo?.systemMessageSupported !== false,
      icon: UserOutlineIcon,
    },
    {
      label: _({
        id: "_vJase" /* Streaming */,
      }),
      isSupported: modelInfo?.streamOutputSupported !== false,
      icon: PlayIcon,
    },
    {
      label: _({
        id: "Uxo4-G" /* Thinking mode */,
      }),
      isSupported: modelInfo?.thinkingSupported,
      icon: RadialIndicatorIcon,
    },
    {
      label: _({
        id: "rWBNca" /* Background mode */,
      }),
      isSupported: modelInfo?.backgroundSupported,
      icon: ClockHistoryIcon,
    },
  ];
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
      renderPrice={renderPrice}
      capabilities={capabilities}
      providerToolDetails={providerToolDetails}
      setShowMore={setShowMore}
      showMore={showMore}
      setIsCopied={setIsCopied}
      isCopied={isCopied}
      extraTabs={extraTabs}
    />
  );
}
