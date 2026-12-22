import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function SkillsStoreItemView({
  plugin,
  installed,
  installing,
  multiSelectMode,
  checked,
  onCardClick,
  onCheckboxChange,
  onInstallClick,
}) {
  return (
    <Stack
      data-element-id="skills-store-item"
      data-element-key={plugin.uuid}
      padding="4"
      gap="2"
      layout="row"
      align="center"
      rounded="xl"
      bordered
      className="border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20"
      group
      cursor="pointer"
      onClick={onCardClick}
    >
      <Stack
        layout="row"
        align="center"
        justify="between"
        overflow="hidden"
        gap="4"
      >
        <Stack layout="row" align="center" justify="start" gap="4" fullWidth>
          <Stack shrinkNone>
            <PluginIcon plugin={plugin} size="medium" />
          </Stack>
          <Stack fullWidth space="1">
            <Text as="p" scale="sm" weight="semibold" className="line-clamp-2">
              {plugin.title}
            </Text>
            <div className="font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
              {plugin.skill?.description || ""}
            </div>
          </Stack>
        </Stack>
        {multiSelectMode ? (
          <div
            data-element-id="skills-store-item-select-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <LabeledCheckbox
              data-element-id="skills-store-item-checkbox"
              checked={checked}
              onChange={onCheckboxChange}
              disabled={installing}
            />
          </div>
        ) : null}
      </Stack>
      {multiSelectMode ? null : (
        <div>
          {installed ? (
            <Text
              as="p"
              tone="success"
              className="dark:text-green-400"
              layout="row"
              extraClassName="justify-center"
              gap="2"
            >
              <CheckIcon className="w-4 h-4" />
            </Text>
          ) : (
            <Button
              data-element-id="skills-store-item-install-button"
              onClick={(event) => {
                event.stopPropagation();
                installing || onInstallClick();
              }}
              disabled={installing}
              rounded="lg"
              weight="semibold"
              layout="rowCenter"
              gap="2"
              scale="sm"
              padding="narrow"
              wrap="nowrap"
              border
              disabledCursor
              className="hover:bg-slate-900/20 active:bg-slate-900/25 disabled:bg-transparent disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 h-9"
            >
              {installing ? <LoadingSpinner /> : <Trans id="TKQ7K-" />}
            </Button>
          )}
        </div>
      )}
    </Stack>
  );
}
