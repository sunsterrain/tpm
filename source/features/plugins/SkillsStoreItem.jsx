import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { InstalledMark } from "../../shared/ui/text/InstalledMark.jsx";
import { StoreItemCard } from "../../shared/ui/layout/StoreItemCard.jsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.jsx";
import { SkillsStoreItemInstallButton } from "./SkillsStoreItemInstallButton.jsx";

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
    <StoreItemCard
      data-element-id="skills-store-item"
      data-element-key={plugin.uuid}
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
            <TwoLineDescription>
              {plugin.skill?.description || ""}
            </TwoLineDescription>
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
            <InstalledMark>
              <CheckIcon className="w-4 h-4" />
            </InstalledMark>
          ) : (
            <SkillsStoreItemInstallButton
              data-element-id="skills-store-item-install-button"
              onClick={(event) => {
                event.stopPropagation();
                if (!installing) {
                  onInstallClick();
                }
              }}
              disabled={installing}
            >
              {installing ? (
                <LoadingSpinner />
              ) : (
                <Trans id="TKQ7K-" /* Install */ />
              )}
            </SkillsStoreItemInstallButton>
          )}
        </div>
      )}
    </StoreItemCard>
  );
}
