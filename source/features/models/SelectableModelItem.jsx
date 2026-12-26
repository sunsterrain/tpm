import { tooltip } from "../../shared/ui/tooltip.js";
import {
  ModelsListModelSelect,
  ModelListTitle,
  NewModelTag,
  ModelEnabledMark,
} from "./ModelListElements.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ModelAndProviderIcons } from "./ModelAndProviderIcons.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans, useLingui } from "@lingui/react";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { ModelCapabilityIndicators } from "./ModelCapabilityIndicators.jsx";
import { ModelIndicators } from "./ModelIndicators.jsx";

export function SelectableModelItem({
  selectsOnClick,
  isSelectingMultiple,
  onModelSelected,
  modelInfo,
  isRecentlyReleased,
  getDefaultModel,
  showModelSettingIndicators,
  showCustomParamsIndicator,
  showLimitsIndicator,
}) {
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
        <Column gap="1" grow minZero className={joinClassNames()}>
          <Row align="start" gap="1">
            <ModelListTitle title={modelInfo.title}>{modelInfo.title}</ModelListTitle>
            {isRecentlyReleased ? (
              <NewModelTag>
                <Trans id="p6NueD" /* NEW */ />
              </NewModelTag>
            ) : null}
            {getDefaultModel.includes(modelInfo.id) ? (
              <ModelEnabledMark
                {...tooltip(
                  translate({
                    id: "OtTlfU" /* Default model */,
                  }),
                )}
              >
                <CheckIcon className="w-2.5 h-2.5" />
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
