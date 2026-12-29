import type { Plugin } from "../../shared/types";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { InstalledMark } from "./ui/InstalledMark.tsx";
import { StoreItemCard } from "./ui/StoreItemCard.tsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { ChangeEventHandler, MouseEvent } from "react";

function SkillsStoreItemInstallButton(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

interface SkillsStoreItemProps {
  plugin: Plugin;
  installed: boolean;
  installing: boolean;
  multiSelectMode: boolean;
  checked: boolean;
  onCardClick: (event: MouseEvent<any>) => void;
  onCheckboxChange: ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
  onInstallClick: () => void;
}

export function SkillsStoreItem({
  plugin,
  installed,
  installing,
  multiSelectMode,
  checked,
  onCardClick,
  onCheckboxChange,
  onInstallClick,
}: SkillsStoreItemProps) {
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
            <TwoLineDescription>{plugin.skill?.description || ""}</TwoLineDescription>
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
              <CheckIcon size="4" />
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
              {installing ? <LoadingSpinner /> : <Trans id="TKQ7K-" /* Install */ />}
            </SkillsStoreItemInstallButton>
          )}
        </div>
      )}
    </StoreItemCard>
  );
}
