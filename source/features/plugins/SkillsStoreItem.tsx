import type { Plugin } from "../../shared/types";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Trans } from "@lingui/react";

import { InstalledMark } from "./ui/InstalledMark.tsx";
import { StoreItemCard } from "./ui/StoreItemCard.tsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import type { ChangeEventHandler, MouseEvent } from "react";

function SkillsStoreItemInstallButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-lg font-semibold flex items-center justify-center gap-2 text-sm px-3 whitespace-nowrap border disabled:cursor-default border-slate-400 dark:border-slate-600 h-9 disabled:bg-transparent disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white"
      variant="toolbar"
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
      <div className="flex justify-between items-center overflow-hidden gap-4">
        <div className="flex items-center justify-start gap-4 w-full">
          <div className="flex-shrink-0">
            <PluginIcon plugin={plugin} size="medium" />
          </div>
          <div className="w-full space-y-1">
            <p className="text-sm font-semibold line-clamp-2">{plugin.title}</p>
            <TwoLineDescription>{plugin.skill?.description || ""}</TwoLineDescription>
          </div>
        </div>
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
      </div>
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
              {installing ? <LoadingSpinner /> : <Trans id="Install" />}
            </SkillsStoreItemInstallButton>
          )}
        </div>
      )}
    </StoreItemCard>
  );
}
