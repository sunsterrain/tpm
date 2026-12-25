import { RadialIndicatorIcon } from "../icons/RadialIndicatorIcon.jsx";
import { thinkingEffortOptions, CountIcon } from "../ChatPage.jsx";
import { LightbulbIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Menu, MenuItem } from "@headlessui/react";
import { ReasoningEffortBadge } from "./ReasoningEffortBadge.jsx";
import { Fragment } from "react";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
export function ThinkingEffortButton({
  thinkingOptions,
  supportedReasoningEfforts,
  onUpdateThinkingOptions,
  onTrack,
}) {
  const enabled = thinkingOptions?.enabled;
  const reasoningEffort = thinkingOptions?.reasoningEffort;
  const items = Array.isArray(supportedReasoningEfforts)
    ? thinkingEffortOptions.filter((thinkingEffortOption) =>
        supportedReasoningEfforts.includes(thinkingEffortOption.value),
      )
    : thinkingEffortOptions;
  const isKnownEffort = items.some((item) => item.value === reasoningEffort);
  return enabled ? (
    <Button
      onClick={() => {
        onUpdateThinkingOptions(null);
        onTrack?.();
      }}
      data-element-id="toggle-thinking-button"
      mutedWhenDisabled
      rounded="lg"
      layout="inlineCenter"
      gap="1.5"
      box="9"
      position="relative"
      variant="tinted"
      outlineColor="blue"
      data-tooltip-content={i18n._({
        id: "mQepIa" /* Disable thinking mode */,
      })}
      data-tooltip-id="global"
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
    </Button>
  ) : (
    <Menu as={Fragment}>
      <MenuTrigger
        data-element-id="toggle-thinking-button"
        variant="menu"
        layout="inlineCenter"
        mutedWhenDisabled
        box="9"
        rounded="lg"
        gap="1.5"
        position="relative"
        outlineColor="blue"
        data-tooltip-content={i18n._({
          id: "9B5tBr" /* Enable thinking mode */,
        })}
        data-tooltip-id="global"
        aria-pressed={false}
        aria-label={i18n._({
          id: "aXYSXE" /* Toggle thinking mode */,
        })}
      >
        <ScreenReaderText>
          <Trans id="9B5tBr" /* Enable thinking mode */ />
        </ScreenReaderText>
        <LightbulbIcon className="w-5 h-5 flex-shrink-0" />
      </MenuTrigger>
      <PopTransition>
        <MenuPanel
          data-element-id="model-settings-thinking-effort-menu"
          anchor="bottom start"
          surface="popup"
          rounded="xl"
          padding="2"
          layer="70"
        >
          <Stack px="2" py="1.5" mb="1">
            <Text weight="semibold" tone="soft" scale="xs" caps>
              <Trans id="UTt_Ta" /* Reasoning Effort */ />
            </Text>
          </Stack>
          {items.map((item) => (
            <MenuItem key={item.value}>
              <Button
                data-element-id="model-settings-thinking-effort-menu-item"
                data-element-key={item.value}
                onClick={() => {
                  onUpdateThinkingOptions({
                    enabled: true,
                    reasoningEffort: item.value,
                  });
                  onTrack?.();
                }}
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
              >
                <CountIcon count={item.arrowCount} icon={item.icon} />
                <span>{item.label()}</span>
              </Button>
            </MenuItem>
          ))}
        </MenuPanel>
      </PopTransition>
    </Menu>
  );
}
