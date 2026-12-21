import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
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
    <div
      data-element-id="skills-store-item"
      data-element-key={plugin.uuid}
      className="p-4 gap-2 flex items-center rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 group cursor-pointer"
      onClick={onCardClick}
    >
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
            onClick={(e) => e.stopPropagation()}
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
            <button
              data-element-id="skills-store-item-install-button"
              onClick={(e) => {
                e.stopPropagation();
                installing || onInstallClick();
              }}
              disabled={installing}
              className="hover:bg-slate-900/20 active:bg-slate-900/25 disabled:bg-transparent disabled:cursor-default disabled:text-slate-500 dark:disabled:text-slate-400 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25 border-slate-400 dark:border-slate-600 px-3 h-9 text-sm font-semibold flex items-center justify-center gap-2 border rounded-lg whitespace-nowrap"
            >
              {installing ? <LoadingSpinner /> : <Trans id="TKQ7K-" />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
