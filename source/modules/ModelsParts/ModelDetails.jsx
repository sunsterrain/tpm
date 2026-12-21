import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ClockHistoryIcon } from "../icons/ClockHistoryIcon.jsx";
import { RadialIndicatorIcon } from "../icons/RadialIndicatorIcon.jsx";
import { PlayIcon } from "../icons/PlayIcon.jsx";
import { UserOutlineIcon } from "../icons/UserOutlineIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { PuzzlePieceIcon } from "../icons/PuzzlePieceIcon.jsx";
import { HistoryRefreshIcon } from "../icons/HistoryRefreshIcon.jsx";
import { ArrowUpIcon } from "../icons/ArrowUpIcon.jsx";
import { renderModelsDetailEditButton } from "./ModelDetailsViews/ModelsDetailEditButton.jsx";
import { WidthHeightView2, AddCircleDashedIcon } from "../Models.jsx";
import { joinClassNames, providerToolDefinitions } from "../ChatUtilities.jsx";
import { modelPricing } from "../ProviderCatalog.jsx";
import { useLingui } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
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
  let { _: b } = useLingui(),
    v = [
      {
        id: "overview",
        label: b({
          id: "6_dCYd",
        }),
      },
      ...extraTabs.map(({ id: e, label: label2, hasIndicator }) => ({
        id: e,
        label: label2,
        hasIndicator,
      })),
    ],
    [selectedTab, setSelectedTab] = React.useState(v[0]),
    [N, S] = React.useState(false),
    [A, M] = React.useState(false),
    [O, I] = React.useState(false);
  if (!modelInfo) return null;
  let T = async () => {
      I(true);
      await onDuplicate();
      I(false);
    },
    D = modelPricing[modelInfo?.id] || {},
    P = ({ price, label: label2, tooltip, id: l }) => (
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
        {"input_price" === l ? (
          <WidthHeightView2 className="rotate-180 w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "output_price" === l ? (
          <ArrowUpIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "cache_read_price" === l ? (
          <HistoryRefreshIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : "cache_creation_price" === l ? (
          <AddCircleDashedIcon className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
        ) : null}
        <span>${price}</span>
      </span>
    ),
    E = [
      {
        label: b({
          id: "ohUJJM",
        }),
        isSupported: modelInfo?.pluginSupported,
        icon: PuzzlePieceIcon,
      },
      {
        label: b({
          id: "KMO2YP",
        }),
        isSupported: modelInfo?.visionSupported,
        icon: EyeIcon,
      },
      {
        label: b({
          id: "g0_9nA",
        }),
        isSupported: modelInfo?.promptCachingSupported,
        icon: HistoryRefreshIcon,
      },
      {
        label: b({
          id: "n39nZ6",
        }),
        isSupported: modelInfo?.systemMessageSupported !== false,
        icon: UserOutlineIcon,
      },
      {
        label: b({
          id: "_vJase",
        }),
        isSupported: modelInfo?.streamOutputSupported !== false,
        icon: PlayIcon,
      },
      {
        label: b({
          id: "Uxo4-G",
        }),
        isSupported: modelInfo?.thinkingSupported,
        icon: RadialIndicatorIcon,
      },
      {
        label: b({
          id: "rWBNca",
        }),
        isSupported: modelInfo?.backgroundSupported,
        icon: ClockHistoryIcon,
      },
    ],
    L = (modelInfo?.providerTools || [])
      .map((e) => providerToolDefinitions.find((t) => t.id === e))
      .filter(Boolean);
  if (O)
    return (
      <div className="w-full flex items-center justify-center h-full">
        <LoadingSpinner />
      </div>
    );
  let U = !enforceDefaultModel && !(isDefault && !multiModelsSelected);
  return renderModelsDetailEditButton({
    modelInfo,
    isDefault,
    onEdit,
    b,
    O,
    updateModelSettingLoading,
    T,
    onDelete,
    U,
    onSetDefault,
    showAddMultipleModelsAsDefault,
    multiModelsSelected,
    onToggleMultiDefault,
    v,
    selectedTab,
    setSelectedTab,
    showModelPricing,
    D,
    P,
    E,
    L,
    M,
    A,
    S,
    N,
    extraTabs,
  });
}
