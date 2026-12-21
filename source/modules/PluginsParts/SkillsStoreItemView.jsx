import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { SkillsStoreItem } from "../components/layout/SkillsStoreItem.jsx";
import { SkillsStoreItemInstallButton } from "../components/buttons/SkillsStoreItemInstallButton.jsx";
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
    <SkillsStoreItem data-element-key={plugin.uuid} onClick={onCardClick}>
      <div className="flex items-center justify-between overflow-hidden gap-4">
        <div className="flex items-center justify-start gap-4 w-full">
          <div className="flex-shrink-0">
            <PluginIcon plugin={plugin} size="medium" />
          </div>
          <div className="w-full space-y-1">
            <p className="text-sm font-semibold line-clamp-2">{plugin.title}</p>
            <div className="font-normal text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
              {plugin.skill?.description || ""}
            </div>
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
            <p className="text-green-600 dark:text-green-400 flex items-center justify-center gap-2">
              <CheckIcon className="w-4 h-4" />
            </p>
          ) : (
            <SkillsStoreItemInstallButton
              onClick={(event) => {
                event.stopPropagation();
                installing || onInstallClick();
              }}
              disabled={installing}
            >
              {installing ? <LoadingSpinner /> : <Trans id="TKQ7K-" />}
            </SkillsStoreItemInstallButton>
          )}
        </div>
      )}
    </SkillsStoreItem>
  );
}
