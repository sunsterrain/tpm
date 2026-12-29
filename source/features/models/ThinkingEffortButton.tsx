import { tooltip } from "../../shared/ui/tooltip.ts";
import { RadialIndicatorIcon } from "../../shared/icons/RadialIndicatorIcon.tsx";
import { thinkingEffortOptions } from "./thinkingEffortOptions.ts";
import { CountIcon } from "./ReasoningEffortIcons.tsx";
import { LightbulbIcon } from "../../shared/icons/LightbulbIcon.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";
import { ReasoningEffortBadge } from "./ReasoningEffortBadge.tsx";
import { Fragment } from "react";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { ComposerToggleButton } from "../../shared/ui/buttons/ComposerToggleButton.tsx";
import { FolderMenuPanel } from "../../shared/ui/menus/FolderMenuPanel.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function ToggleThinkingButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="menu"
      layout="inlineCenter"
      mutedWhenDisabled
      box="9"
      rounded="lg"
      gap="1.5"
      position="relative"
      outlineColor="blue"
      {...props}
    />
  );
}

function ReasoningEffortText(props: TextProps) {
  return <Text weight="semibold" tone="soft" scale="xs" caps {...props} />;
}

function ModelSettingsThinkingEffortMenuItem(props: ButtonProps) {
  return (
    <Button
      menuFocus
      rounded="md"
      layout="row"
      gap="2"
      fullWidth
      scale="sm"
      padding="slim"
      cursor="default"
      tone="strong"
      group
      {...props}
    />
  );
}

interface ThinkingEffortButtonProps {
  thinkingOptions: { enabled: boolean; reasoningEffort: any };
  supportedReasoningEfforts: any[];
  onUpdateThinkingOptions: (value: { enabled: boolean; reasoningEffort: string } | null) => void;
  onTrack: () => void;
}

export function ThinkingEffortButton({
  thinkingOptions,
  supportedReasoningEfforts,
  onUpdateThinkingOptions,
  onTrack,
}: ThinkingEffortButtonProps) {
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
