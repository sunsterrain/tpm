import type { Model } from "../../../shared/types";
import { Box } from "../../../shared/ui/Box.tsx";
import { i18n } from "@lingui/core";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { HeaderMenuTrigger } from "../../../shared/ui/buttons/HeaderMenuTrigger.tsx";
import { MenuChevronDown } from "../../../shared/ui/icons/MenuChevronDown.tsx";
import { ModelAndProviderIcons } from "../ModelAndProviderIcons.tsx";
import { PickerButtonLabel } from "./ModelPickerElements.tsx";

interface ModelPickerTriggerProps {
  isOpen: boolean;
  selectedModels: Model[];
  fallbackModelIcon: string;
}

/** Shows the selected model, or up to three icons and a count. */
export function ModelPickerTrigger({
  isOpen,
  selectedModels,
  fallbackModelIcon,
}: ModelPickerTriggerProps) {
  return (
    <HeaderMenuTrigger
      data-element-id="model-picker-menu-button"
      aria-label={i18n._({
        id: "tZk12G" /* Choose model */,
      })}
      variant={isOpen ? "highlighted" : "toolbar"}
    >
      {selectedModels.length <= 1 ? (
        <>
          <ModelAndProviderIcons
            size="size6"
            model={selectedModels[0]?.id}
            defaultURL={selectedModels[0]?.iconUrl || fallbackModelIcon}
          />
          {selectedModels[0]?.title ? (
            <PickerButtonLabel>{selectedModels[0].title}</PickerButtonLabel>
          ) : null}
          <MenuChevronDown />
        </>
      ) : (
        <CenteredRow ps="4" gapX="1.5">
          {selectedModels.slice(0, 3).map((selectedModel) => (
            <Box ms="-4" key={selectedModel.id}>
              <ModelAndProviderIcons
                size="size6"
                model={selectedModel.id}
                defaultURL={selectedModel.iconUrl || fallbackModelIcon}
              />
            </Box>
          ))}
          {selectedModels.length > 3 ? (
            <Text weight="normal" scale="sm">
              +{selectedModels.length - 3}
            </Text>
          ) : null}
          <MenuChevronDown />
        </CenteredRow>
      )}
    </HeaderMenuTrigger>
  );
}
