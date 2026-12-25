import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PlusIcon } from "../../../services/storage/ChatStorage.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { ModelSelectionIconButton } from "../../../shared/ui/icons/ModelSelectionIconButton.jsx";
import { MenuChoiceRow } from "../../../shared/ui/layout/MenuChoiceRow.jsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.jsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.jsx";
import { ModelPickerDismissModelButton } from "./ModelPickerElements.jsx";

/** One model to choose. Dismiss and add buttons appear when their handler is given. */
export function ModelMenuItem({
  modelInfo,
  showNewBadge = false,
  isMultiModelActive,
  onSelect,
  onDismiss,
  onAddToSelection,
}) {
  return (
    <MenuItem>
      <MenuChoiceRow
        data-element-id="model-picker-menu-item"
        data-element-key={modelInfo.id}
        onClick={() => {
          onSelect(modelInfo.id);
        }}
      >
        <Row justify="start" gap="2" minZero>
          <Row title={modelInfo.title} justify="start" gap="2" minZero>
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="size6"
            />
            <Paragraph title={modelInfo.title} truncate>
              {modelInfo.title}
            </Paragraph>
            {modelInfo.new && showNewBadge ? (
              <Text scale="xs" weight="semibold" tone="successLight">
                <Trans id="p6NueD" /* NEW */ />
              </Text>
            ) : null}
          </Row>
        </Row>
        <CenteredRow group gap="3">
          {onDismiss ? (
            <Row
              position="relative"
              data-tooltip-id="global"
              data-tooltip-content={i18n._({
                id: "oGCy-V" /* Dismiss this model */,
              })}
              align="none"
            >
              <ModelPickerDismissModelButton
                data-element-id="model-picker-dismiss-model-button"
                aria-label={i18n._({
                  id: "LHvIwl" /* Dismiss {0} */,
                  values: {
                    0: modelInfo.title,
                  },
                })}
                onClick={(event) => {
                  event.stopPropagation();
                  onDismiss(modelInfo);
                }}
              >
                <CloseIcon className="w-4 h-4" />
              </ModelPickerDismissModelButton>
              <div className="[@media(hover:none)]:hidden pointer-fine:group-hover:hidden peer-focus:hidden">
                <ModelCapabilityIndicators modelInfo={modelInfo} />
              </div>
            </Row>
          ) : (
            <ModelCapabilityIndicators modelInfo={modelInfo} />
          )}
          {onAddToSelection ? (
            <ModelSelectionIconButton
              data-element-id="model-picker-add-to-selection-button"
              aria-label={i18n._({
                id: "idM8Hu" /* Add {0} to selection */,
                values: {
                  0: modelInfo.title,
                },
              })}
              data-tooltip-id="global"
              data-tooltip-content={
                isMultiModelActive
                  ? undefined
                  : i18n._({
                      id: "PGA9Wi" /* Activate multi-model */,
                    })
              }
              layout="inlineCenter"
              onClick={(event) => {
                event.stopPropagation();
                onAddToSelection(modelInfo.id);
              }}
            >
              <PlusIcon className="w-4 h-4" />
            </ModelSelectionIconButton>
          ) : null}
        </CenteredRow>
      </MenuChoiceRow>
    </MenuItem>
  );
}
