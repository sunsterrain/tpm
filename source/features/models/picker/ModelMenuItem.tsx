import { tooltip } from "../../../shared/ui/tooltip.ts";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { ModelSelectionIconButton } from "../ui/ModelSelectionIconButton.tsx";
import { MenuChoiceRow } from "../ui/MenuChoiceRow.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.tsx";
import { ModelPickerDismissModelButton } from "./ModelPickerElements.tsx";
import type { Model } from "../../../shared/types";

interface ModelMenuItemProps {
  modelInfo: Model;
  showNewBadge?: boolean;
  isMultiModelActive: boolean;
  onSelect: (modelID: string) => void;
  onDismiss?: (model: Model) => void;
  onAddToSelection?: (modelID: string) => void;
}

/** One model to choose. Dismiss and add buttons appear when their handler is given. */
export function ModelMenuItem({
  modelInfo,
  showNewBadge = false,
  isMultiModelActive,
  onSelect,
  onDismiss,
  onAddToSelection,
}: ModelMenuItemProps) {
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
              {...tooltip(
                i18n._({
                  id: "oGCy-V" /* Dismiss this model */,
                }),
              )}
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
                <CloseIcon size="4" />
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
              {...tooltip(
                isMultiModelActive
                  ? undefined
                  : i18n._({
                      id: "PGA9Wi" /* Activate multi-model */,
                    }),
              )}
              layout="inlineCenter"
              onClick={(event) => {
                event.stopPropagation();
                onAddToSelection(modelInfo.id);
              }}
            >
              <PlusIcon size="4" />
            </ModelSelectionIconButton>
          ) : null}
        </CenteredRow>
      </MenuChoiceRow>
    </MenuItem>
  );
}
