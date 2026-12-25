import { RadialIndicatorIcon } from "../icons/RadialIndicatorIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { thinkingEffortOptions, CountIcon } from "../ChatPage.jsx";
import { LightbulbIcon } from "../icons/ClockSearchAndUtilityIcons.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { ReasoningEffortBadge } from "./ReasoningEffortBadge.jsx";
import { Fragment } from "react";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
      className={joinClassNames(
        "focus-visible:outline-blue-600 bg-blue-200 dark:bg-blue-800 text-blue-600 dark:text-blue-200 hover:bg-blue-300 active:bg-blue-400 hover:bg-blue-300/80 active:bg-blue-400/80",
      )}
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
      <MenuButton
        data-element-id="toggle-thinking-button"
        className={joinClassNames(
          "relative focus-visible:outline-blue-600 h-9 rounded-lg justify-center items-center gap-1.5 inline-flex disabled:text-neutral-400 dark:disabled:text-neutral-500",
          "text-slate-900 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 w-9",
        )}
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
      </MenuButton>
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <MenuItems
          data-element-id="model-settings-thinking-effort-menu"
          anchor="bottom start"
          className="z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-slate-200 dark:ring-white/[15%] p-2 focus:outline-none"
        >
          <Stack px="2" py="1.5" mb="1">
            <Text
              weight="semibold"
              tone="soft"
              scale="xs"
              className="uppercase tracking-wide"
            >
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
                className={joinClassNames(
                  "group text-slate-900 dark:text-white",
                )}
              >
                <CountIcon count={item.arrowCount} icon={item.icon} />
                <span>{item.label()}</span>
              </Button>
            </MenuItem>
          ))}
        </MenuItems>
      </Transition>
    </Menu>
  );
}
