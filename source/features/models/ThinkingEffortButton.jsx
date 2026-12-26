import { tooltip } from "../../shared/ui/tooltip.js";
import { RadialIndicatorIcon } from "../../shared/icons/RadialIndicatorIcon.jsx";
import { thinkingEffortOptions } from "./thinkingEffortOptions.js";
import { CountIcon } from "./ReasoningEffortIcons.jsx";
import { LightbulbIcon } from "../../shared/icons/LightbulbIcon.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";
import { ReasoningEffortBadge } from "./ReasoningEffortBadge.jsx";
import { Fragment } from "react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { PopTransition } from "../../shared/ui/PopTransition.jsx";
import { ComposerToggleButton } from "../../shared/ui/buttons/ComposerToggleButton.jsx";
import { FolderMenuPanel } from "../../shared/ui/menus/FolderMenuPanel.jsx";
import {
  ModelSettingsThinkingEffortMenuItem,
  ReasoningEffortText,
  ToggleThinkingButton,
} from "./ThinkingEffortButtonElements.jsx";

export function ThinkingEffortButton({
  thinkingOptions,
  supportedReasoningEfforts,
  onUpdateThinkingOptions,
  onTrack,
}) {
  const enabled = thinkingOptions?.enabled;
  const reasoningEffort = thinkingOptions?.reasoningEffort;
  const availableOptions = Array.isArray(supportedReasoningEfforts)
    ? thinkingEffortOptions.filter((thinkingEffortOption) =>
        supportedReasoningEfforts.includes(thinkingEffortOption.value),
      )
    : thinkingEffortOptions;
  const isKnownEffort = availableOptions.some((item) => item.value === reasoningEffort);
  return enabled ? (
    <ComposerToggleButton
      onClick={() => {
        onUpdateThinkingOptions(null);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      variant="tinted"
      {...tooltip(
        i18n._({
          id: "mQepIa" /* Disable thinking mode */,
        }),
      )}
      aria-pressed={true}
      aria-label={i18n._({
        id: "aXYSXE" /* Toggle thinking mode */,
      })}
    >
      <ScreenReaderText>
        <Trans id="mQepIa" /* Disable thinking mode */ />
      </ScreenReaderText>
      <RadialIndicatorIcon className="w-5 h-5 flex-shrink-0" />
      <ReasoningEffortBadge effort={isKnownEffort ? reasoningEffort : null} />
    </ComposerToggleButton>
  ) : (
    <Menu as={Fragment}>
      <ToggleThinkingButton
        data-element-id="toggle-thinking-button"
        {...tooltip(
          i18n._({
            id: "9B5tBr" /* Enable thinking mode */,
          }),
        )}
        aria-pressed={false}
        aria-label={i18n._({
          id: "aXYSXE" /* Toggle thinking mode */,
        })}
      >
        <ScreenReaderText>
          <Trans id="9B5tBr" /* Enable thinking mode */ />
        </ScreenReaderText>
        <LightbulbIcon className="w-5 h-5 flex-shrink-0" />
      </ToggleThinkingButton>
      <PopTransition>
        <FolderMenuPanel
          data-element-id="model-settings-thinking-effort-menu"
          anchor="bottom start"
        >
          <Stack px="2" py="1.5" mb="1">
            <ReasoningEffortText>
              <Trans id="UTt_Ta" /* Reasoning Effort */ />
            </ReasoningEffortText>
          </Stack>
          {availableOptions.map((item) => (
            <MenuItem key={item.value}>
              <ModelSettingsThinkingEffortMenuItem
                icon={<CountIcon count={item.arrowCount} icon={item.icon} />}
                data-element-id="model-settings-thinking-effort-menu-item"
                data-element-key={item.value}
                onClick={() => {
                  onUpdateThinkingOptions({
                    enabled: true,
                    reasoningEffort: item.value,
                  });
                  onTrack?.();
                }}
              >
                {item.label()}
              </ModelSettingsThinkingEffortMenuItem>
            </MenuItem>
          ))}
        </FolderMenuPanel>
      </PopTransition>
    </Menu>
  );
}
