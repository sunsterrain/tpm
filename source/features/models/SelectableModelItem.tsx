import type { ComponentProps } from "react";

import { tooltip } from "../../shared/ui/tooltip.ts";

import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";

import { Trans, useLingui } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { ModelCapabilityIndicators } from "./ModelCapabilityIndicators.tsx";
import { ModelIndicators } from "./ModelIndicators.tsx";
import type { Model } from "../../shared/types";

interface SelectableModelItemProps {
  selectsOnClick: boolean;
  isSelectingMultiple: boolean;
  onModelSelected: (event: Model) => void;
  modelInfo: Model;
  isRecentlyReleased: boolean;
  defaultModelIDs: string[];
  showModelSettingIndicators: boolean;
  showCustomParamsIndicator: boolean;
  showLimitsIndicator: boolean;
}

export function SelectableModelItem({
  selectsOnClick,
  isSelectingMultiple,
  onModelSelected,
  modelInfo,
  isRecentlyReleased,
  defaultModelIDs,
  showModelSettingIndicators,
  showCustomParamsIndicator,
  showLimitsIndicator,
}: SelectableModelItemProps) {
  const { _: translate } = useLingui();
  return (
    <ModelsListModelSelect
      data-element-id="models-list-model-select-button"
      role="button"
      onClick={() => {
        if (selectsOnClick && !isSelectingMultiple) {
          onModelSelected(modelInfo);
        }
      }}
    >
      <div className="flex items-center gap-2">
        <ModelAndProviderIcons
          model={modelInfo.id}
          defaultURL={modelInfo.iconUrl}
          size="rounded-small"
        />
        <div className="flex flex-col gap-1 flex-1 min-w-0">
          <div className="flex items-start gap-1">
            <ModelListTitle title={modelInfo.title}>{modelInfo.title}</ModelListTitle>
            {isRecentlyReleased ? (
              <span className="shrink-0 leading-5 text-xs font-semibold text-green-500">
                <Trans id="NEW" />
              </span>
            ) : null}
            {defaultModelIDs.includes(modelInfo.id) ? (
              <ModelEnabledMark {...tooltip(translate("Default model"))}>
                <CheckIcon className="w-2.5 h-2.5" />
              </ModelEnabledMark>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <ModelCapabilityIndicators modelInfo={modelInfo} />
            {showModelSettingIndicators ? (
              <ModelIndicators
                showCustomParamsIndicator={showCustomParamsIndicator}
                showLimitsIndicator={showLimitsIndicator}
              />
            ) : null}
          </div>
        </div>
      </div>
    </ModelsListModelSelect>
  );
}

function ModelsListModelSelect(props: ComponentProps<"div">) {
  return <div className="antialiased py-2 -my-1 relative z-10 min-w-0 w-full" {...props} />;
}

function ModelListTitle(props: ComponentProps<"span">) {
  return (
    <span
      className="min-w-0 break-words line-clamp-2 text-sm font-semibold text-slate-900 dark:text-white transition-colors"
      {...props}
    />
  );
}

function ModelEnabledMark(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center mt-0.5 shrink-0 p-0.5 text-white bg-green-600 dark:bg-green-500 rounded-full justify-center"
      {...props}
    />
  );
}
