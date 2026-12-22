import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ClockHistoryIcon } from "../icons/ClockHistoryIcon.jsx";
import { RadialIndicatorIcon } from "../icons/RadialIndicatorIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { HistoryRefreshIcon } from "../icons/HistoryRefreshIcon.jsx";
import { ArrowUpIcon } from "../icons/ArrowUpIcon.jsx";
import { ModelsDetailEditButton } from "./ModelDetailsViews/ModelsDetailEditButton.jsx";
import { WidthHeightView2, AddCircleDashedIcon } from "../Models.jsx";
import { providerToolDefinitions } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
import { useLingui } from "@lingui/react";
import { useState } from "react";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
  const items = [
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
  const [selectedTab, setSelectedTab] = useState(items[0]);
  const [flag, setFlag] = useState(false);
  const [flag2, setFlag2] = useState(false);
  const [flag3, setFlag3] = useState(false);
  if (!modelInfo) return null;
  const handleGlobal = async () => {
    setFlag3(true);
    await onDuplicate();
    setFlag3(false);
  };
  const modelPricingEntry = modelPricing[modelInfo?.id] || {};
  const Component = ({ price, label, tooltip, id }) => (
    <InlineRow
      gap="1"
      className={joinClassNames(
        "cursor-default",
        tooltip
          ? "underline underline-offset-2 decoration-dashed decoration-slate-400"
          : "",
      )}
      data-tooltip-id="global"
      data-tooltip-content={label + (tooltip ? ` (${tooltip})` : "")}
    >
      {id === "input_price" ? (
        <WidthHeightView2 className="rotate-180 w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
      ) : id === "output_price" ? (
        <ArrowUpIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
      ) : id === "cache_read_price" ? (
        <HistoryRefreshIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
      ) : id === "cache_creation_price" ? (
        <AddCircleDashedIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
      ) : null}
      <span>${price}</span>
    </InlineRow>
  );
  const items2 = [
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
  const filtered = (modelInfo?.providerTools || [])
    .map((providerTool) =>
      providerToolDefinitions.find(
        (providerToolDefinition) => providerToolDefinition.id === providerTool,
      ),
    )
    .filter(Boolean);
  if (flag3)
    return (
      <CenteredRow fullWidth fullHeight>
        <LoadingSpinner />
      </CenteredRow>
    );
  const isMissing =
    !enforceDefaultModel && !(isDefault && !multiModelsSelected);
  return (
    <ModelsDetailEditButton
      modelInfo={modelInfo}
      isDefault={isDefault}
      onEdit={onEdit}
      callback={_}
      O10={flag3}
      updateModelSettingLoading={updateModelSettingLoading}
      handleGlobal={handleGlobal}
      onDelete={onDelete}
      isMissing={isMissing}
      onSetDefault={onSetDefault}
      showAddMultipleModelsAsDefault={showAddMultipleModelsAsDefault}
      multiModelsSelected={multiModelsSelected}
      onToggleMultiDefault={onToggleMultiDefault}
      tabList={items}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      showModelPricing={showModelPricing}
      modelPricingEntry={modelPricingEntry}
      P10={Component}
      E10={items2}
      filtered={filtered}
      setFlag={setFlag2}
      A10={flag2}
      setFlag2={setFlag}
      N10={flag}
      extraTabs={extraTabs}
    />
  );
}
