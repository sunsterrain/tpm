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
import { joinClassNames, providerToolDefinitions } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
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
  let { _: _ } = useLingui(),
    items = [
      {
        id: "overview",
        label: _({
          id: "6_dCYd",
        }),
      },
      ...extraTabs.map(({ id: id, label: label2, hasIndicator }) => ({
        id: id,
        label: label2,
        hasIndicator,
      })),
    ],
    [selectedTab, setSelectedTab] = React.useState(items[0]),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [flag3, setFlag3] = React.useState(false);
  if (!modelInfo) return null;
  let helper = async () => {
      setFlag3(true);
      await onDuplicate();
      setFlag3(false);
    },
    modelPricingEntry = modelPricing[modelInfo?.id] || {},
    Component = ({ price, label: label2, tooltip, id: id }) => (
      <span
        className={joinClassNames(
          "flex items-center gap-1 cursor-default",
          tooltip
            ? "underline underline-offset-2 decoration-dashed decoration-slate-400"
            : "",
        )}
        data-tooltip-id="global"
        data-tooltip-content={label2 + (tooltip ? ` (${tooltip})` : "")}
      >
        {"input_price" === id ? (
          <WidthHeightView2 className="rotate-180 w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "output_price" === id ? (
          <ArrowUpIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "cache_read_price" === id ? (
          <HistoryRefreshIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "cache_creation_price" === id ? (
          <AddCircleDashedIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : null}
        <span>${price}</span>
      </span>
    ),
    items2 = [
      {
        label: _({
          id: "ohUJJM",
        }),
        isSupported: modelInfo?.pluginSupported,
        icon: PuzzlePieceIcon,
      },
      {
        label: _({
          id: "KMO2YP",
        }),
        isSupported: modelInfo?.visionSupported,
        icon: EyeIcon,
      },
      {
        label: _({
          id: "g0_9nA",
        }),
        isSupported: modelInfo?.promptCachingSupported,
        icon: HistoryRefreshIcon,
      },
      {
        label: _({
          id: "n39nZ6",
        }),
        isSupported: modelInfo?.systemMessageSupported !== false,
        icon: UserOutlineIcon,
      },
      {
        label: _({
          id: "_vJase",
        }),
        isSupported: modelInfo?.streamOutputSupported !== false,
        icon: PlayIcon,
      },
      {
        label: _({
          id: "Uxo4-G",
        }),
        isSupported: modelInfo?.thinkingSupported,
        icon: RadialIndicatorIcon,
      },
      {
        label: _({
          id: "rWBNca",
        }),
        isSupported: modelInfo?.backgroundSupported,
        icon: ClockHistoryIcon,
      },
    ],
    filtered = (modelInfo?.providerTools || [])
      .map((item) =>
        providerToolDefinitions.find(
          (providerToolDefinition) => providerToolDefinition.id === item,
        ),
      )
      .filter(Boolean);
  if (flag3)
    return (
      <Stack
        layout="row"
        align="center"
        justify="center"
        fullWidth
        className="h-full"
      >
        <LoadingSpinner />
      </Stack>
    );
  let isMissing = !enforceDefaultModel && !(isDefault && !multiModelsSelected);
  return (
    <ModelsDetailEditButton
      modelInfo={modelInfo}
      isDefault={isDefault}
      onEdit={onEdit}
      b={_}
      O={flag3}
      updateModelSettingLoading={updateModelSettingLoading}
      T={helper}
      onDelete={onDelete}
      U={isMissing}
      onSetDefault={onSetDefault}
      showAddMultipleModelsAsDefault={showAddMultipleModelsAsDefault}
      multiModelsSelected={multiModelsSelected}
      onToggleMultiDefault={onToggleMultiDefault}
      v={items}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      showModelPricing={showModelPricing}
      D={modelPricingEntry}
      P={Component}
      E={items2}
      L={filtered}
      M={setFlag2}
      A={flag2}
      S={setFlag}
      N={flag}
      extraTabs={extraTabs}
    />
  );
}
