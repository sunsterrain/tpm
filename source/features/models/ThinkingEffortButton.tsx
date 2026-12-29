import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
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

import { PopTransition } from "../../shared/ui/PopTransition.tsx";
import { ComposerToggleButton } from "../../shared/ui/buttons/ComposerToggleButton.tsx";
import { FolderMenuPanel } from "../../shared/ui/menus/FolderMenuPanel.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { MenuTrigger, type MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";

function ToggleThinkingButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="menu"
      {...props}
      className={joinClassNames(
        "inline-flex items-center justify-center dark:disabled:text-neutral-500 disabled:text-neutral-400 h-9 w-9 rounded-lg gap-1.5 relative focus-visible:outline-blue-600",
        props.className,
      )}
    />
  );
}

function ModelSettingsThinkingEffortMenuItem(props: ButtonProps) {
  return (
    <Button
      className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 rounded-md flex items-center gap-2 w-full text-sm px-2 py-2 cursor-default text-slate-900 dark:text-white group"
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
      {...tooltip(i18n._("Disable thinking mode"))}
      aria-pressed={true}
      aria-label={i18n._("Toggle thinking mode")}
    >
      <ScreenReaderText>
        <Trans id="Disable thinking mode" />
      </ScreenReaderText>
      <RadialIndicatorIcon className="w-5 h-5 flex-shrink-0" />
      <ReasoningEffortBadge effort={isKnownEffort ? reasoningEffort : null} />
    </ComposerToggleButton>
  ) : (
    <Menu as={Fragment}>
      <ToggleThinkingButton
        data-element-id="toggle-thinking-button"
        {...tooltip(i18n._("Enable thinking mode"))}
        aria-pressed={false}
        aria-label={i18n._("Toggle thinking mode")}
      >
        <ScreenReaderText>
          <Trans id="Enable thinking mode" />
        </ScreenReaderText>
        <LightbulbIcon className="w-5 h-5 flex-shrink-0" />
      </ToggleThinkingButton>
      <PopTransition>
        <FolderMenuPanel
          data-element-id="model-settings-thinking-effort-menu"
          anchor="bottom start"
        >
          <div className="px-2 py-1.5 mb-1">
            <span className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">
              <Trans id="Reasoning Effort" />
            </span>
          </div>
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
