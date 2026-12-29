import { tooltip } from "../../shared/ui/tooltip.ts";
import {
  ModelsListModelSelect,
  ModelListTitle,
  NewModelTag,
  ModelEnabledMark,
} from "./ModelListElements.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.tsx";
import { Column } from "../../shared/ui/Column.tsx";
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
      <Row gap="2">
        <ModelAndProviderIcons
          model={modelInfo.id}
          defaultURL={modelInfo.iconUrl}
          size="rounded-small"
        />
        <Column gap="1" grow minZero>
          <Row align="start" gap="1">
            <ModelListTitle title={modelInfo.title}>{modelInfo.title}</ModelListTitle>
            {isRecentlyReleased ? (
              <NewModelTag>
                <Trans id="p6NueD" /* NEW */ />
              </NewModelTag>
            ) : null}
            {defaultModelIDs.includes(modelInfo.id) ? (
              <ModelEnabledMark
                {...tooltip(
                  translate({
                    id: "OtTlfU" /* Default model */,
                  }),
                )}
              >
                <CheckIcon size="2.5" />
              </ModelEnabledMark>
            ) : null}
          </Row>
          <Row gap="2">
            <ModelCapabilityIndicators modelInfo={modelInfo} />
            {showModelSettingIndicators ? (
              <ModelIndicators
                showCustomParamsIndicator={showCustomParamsIndicator}
                showLimitsIndicator={showLimitsIndicator}
              />
            ) : null}
          </Row>
        </Column>
      </Row>
    </ModelsListModelSelect>
  );
}
