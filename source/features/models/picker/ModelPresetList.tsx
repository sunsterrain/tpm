import type { ComponentProps } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { DividerBlock } from "../../../shared/ui/common/DividerBlock.tsx";
import { MenuSectionLabel } from "../ui/MenuSectionLabel.tsx";
import { GrowingLabelRow } from "../../../shared/ui/layout/GrowingLabelRow.tsx";
import { MenuChoiceRow } from "../ui/MenuChoiceRow.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { ModelPickerPresetRemoveButton } from "./ModelPickerElements.tsx";
import { getPresetModels } from "./modelPresets.ts";
import type { Model } from "../../../shared/types";

type PresetModelIconProps = Omit<ComponentProps<"span">, "overlapping"> & {
  overlapping: boolean;
};

function PresetModelIcon({ overlapping, ...props }: PresetModelIconProps) {
  return <span className={overlapping ? "-ms-2" : ""} {...props} />;
}

const MAX_PRESET_ICONS = 8;
interface ModelPresetListProps {
  presets: any[];
  allModels: Model[];
  onSelect: (modelIDs: string[]) => void;
  onDelete: (presetID: string) => void;
}

export function ModelPresetList({ presets, allModels, onSelect, onDelete }: ModelPresetListProps) {
  return (
    <div>
      <MenuSectionLabel>
        <Trans id="cE194A" /* Model presets */ />
      </MenuSectionLabel>
      {presets.map((preset) => (
        <MenuItem key={preset.id}>
          {({ close }) => (
            <MenuChoiceRow
              data-element-id="model-picker-preset-item"
              data-element-key={preset.id}
              onClick={() => {
                onSelect(preset.modelIDs);
                close();
              }}
            >
              <GrowingLabelRow textAlign="start">
                <Row fixedSize>
                  {getPresetModels(preset, allModels)
                    .slice(0, MAX_PRESET_ICONS)
                    .map((modelInfo: Model, index: number) => (
                      <PresetModelIcon
                        {...tooltip(modelInfo.title)}
                        overlapping={index > 0}
                        key={modelInfo.id}
                      >
                        <ModelAndProviderIcons
                          model={modelInfo.id}
                          defaultURL={modelInfo.iconUrl}
                          size="size6"
                        />
                      </PresetModelIcon>
                    ))}
                  {preset.modelIDs?.length > MAX_PRESET_ICONS ? (
                    <Text scale="xs" tone="body" ms="1">
                      +{preset.modelIDs.length - MAX_PRESET_ICONS}
                    </Text>
                  ) : null}
                </Row>
                <Text truncate layout="start">
                  {preset.name}
                </Text>
              </GrowingLabelRow>
              <ModelPickerPresetRemoveButton
                data-element-id="model-picker-preset-remove-button"
                type="button"
                {...tooltip(
                  i18n._({
                    id: "BcUx6b" /* Remove preset */,
                  }),
                )}
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete(preset.id);
                }}
                aria-label={i18n._({
                  id: "BcUx6b" /* Remove preset */,
                })}
              >
                <CloseIcon size="4" />
              </ModelPickerPresetRemoveButton>
            </MenuChoiceRow>
          )}
        </MenuItem>
      ))}
      <DividerBlock />
    </div>
  );
}
