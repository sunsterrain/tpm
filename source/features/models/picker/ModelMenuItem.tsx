import { type ButtonProps, Button } from "../../../shared/ui/Button.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";

import { ModelSelectionIconButton } from "../ui/ModelSelectionIconButton.tsx";
import { MenuChoiceRow } from "../ui/MenuChoiceRow.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { ModelCapabilityIndicators } from "../ModelCapabilityIndicators.tsx";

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
        <div className="flex items-center justify-start gap-2 min-w-0">
          <div title={modelInfo.title} className="flex items-center justify-start gap-2 min-w-0">
            <ModelAndProviderIcons
              model={modelInfo.id}
              defaultURL={modelInfo.iconUrl}
              size="size6"
            />
            <p title={modelInfo.title} className="truncate">
              {modelInfo.title}
            </p>
            {modelInfo.new && showNewBadge ? (
              <span className="text-xs font-semibold text-green-500">
                <Trans id="NEW" />
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex items-center justify-center group gap-3">
          {onDismiss ? (
            <div className="flex relative" {...tooltip(i18n._("Dismiss this model"))}>
              <ModelPickerDismissModelButton
                data-element-id="model-picker-dismiss-model-button"
                aria-label={i18n._("Dismiss {0}", {
                  0: modelInfo.title,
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
            </div>
          ) : (
            <ModelCapabilityIndicators modelInfo={modelInfo} />
          )}
          {onAddToSelection ? (
            <ModelSelectionIconButton
              data-element-id="model-picker-add-to-selection-button"
              aria-label={i18n._("Add {0} to selection", {
                0: modelInfo.title,
              })}
              {...tooltip(isMultiModelActive ? undefined : i18n._("Activate multi-model"))}
              className="inline-flex items-center justify-center"
              onClick={(event) => {
                event.stopPropagation();
                onAddToSelection(modelInfo.id);
              }}
            >
              <PlusIcon className="w-4 h-4" />
            </ModelSelectionIconButton>
          ) : null}
        </div>
      </MenuChoiceRow>
    </MenuItem>
  );
}

function ModelPickerDismissModelButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      className="peer opacity-0 pointer-events-none [@media(hover:none)]:static [@media(hover:none)]:opacity-100 [@media(hover:none)]:pointer-events-auto pointer-fine:group-hover:static pointer-fine:group-hover:opacity-100 pointer-fine:group-hover:pointer-events-auto focus:static focus:opacity-100 focus:pointer-events-auto flex items-center justify-center top-0 end-0 md:p-1 md:rounded-md rounded-lg transition-colors p-2 aspect-square absolute focus-visible:outline-blue-600"
      {...props}
    />
  );
}
