import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
export function SkillsStoreItem({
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
    <Row
      data-element-id="skills-store-item"
      data-element-key={plugin.uuid}
      padding="4"
      gap="2"
      rounded="xl"
      bordered
      line="slate"
      highlight="glass"
      group
      cursor="pointer"
      onClick={onCardClick}
    >
      <SplitRow overflow="hidden" gap="4">
        <Row justify="start" gap="4" fullWidth>
          <Stack shrinkNone>
            <PluginIcon plugin={plugin} size="medium" />
          </Stack>
          <Stack fullWidth space="1">
            <Paragraph scale="sm" weight="semibold" lineClamp="2">
              {plugin.title}
            </Paragraph>
            <Box tone="soft" textSize="xs" weight="normal" lineClamp="2">
              {plugin.skill?.description || ""}
            </Box>
          </Stack>
        </Row>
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
      </SplitRow>
      {multiSelectMode ? null : (
        <div>
          {installed ? (
            <Paragraph
              tone="success"
              className="dark:text-green-400"
              layout="row"
              extraClassName="justify-center"
              gap="2"
            >
              <CheckIcon className="w-4 h-4" />
            </Paragraph>
          ) : (
            <Button
              data-element-id="skills-store-item-install-button"
              onClick={(event) => {
                event.stopPropagation();
                if (!installing) {
                  onInstallClick();
                }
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
              variant="toolbar"
              line="slateDeep"
              h="9"
              disabledFill="clear"
              className="disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white"
            >
              {installing ? (
                <LoadingSpinner />
              ) : (
                <Trans id="TKQ7K-" /* Install */ />
              )}
            </Button>
          )}
        </div>
      )}
    </Row>
  );
}
