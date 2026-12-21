import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ConnectedSquaresIcon } from "../icons/ConnectedSquaresIcon.jsx";
import "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
export function PluginPresetMenuItemView({
  preset,
  members,
  active,
  disabled = false,
  disabledReason,
  onApply,
  onEdit,
}) {
  return (
    <div
      role="menuitemradio"
      aria-checked={active}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-element-id="plugin-preset-menu-item"
      data-element-key={preset.id}
      data-tooltip-id={disabled && disabledReason ? "global" : void 0}
      data-tooltip-content={disabled ? disabledReason : void 0}
      className={joinClassNames(
        "group w-full rounded-[10px] flex items-center justify-between px-2 py-1.5 sm:text-sm text-base gap-2 transition-colors outline-none focus-visible:bg-slate-900/10 dark:focus-visible:bg-white/20",
        active ? "font-semibold" : "font-normal",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25",
      )}
      onClick={() => {
        disabled || onApply(preset);
      }}
      onKeyDown={(t) => {
        if (!(disabled || ("Enter" !== t.key && " " !== t.key))) {
          t.preventDefault();
          t.stopPropagation();
          onApply(preset);
        }
      }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <ConnectedSquaresIcon className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400" />
        <span className="truncate">{preset.title}</span>
      </div>
      <div className="flex items-center gap-1 flex-none">
        <div className="isolate flex -space-x-3">
          {members.slice(0, 3).map((e) => (
            <div
              className="p-[3px] flex items-center justify-center rounded-full bg-slate-200 ring-1 ring-white dark:bg-slate-800 dark:ring-white/10 z-10"
              key={e.uuid}
            >
              <PluginIcon plugin={e} size="extra-small" />
            </div>
          ))}
        </div>
        {members.length > 3 ? (
          <span className="leading-none text-sm text-slate-900 dark:text-white">
            +{members.length - 3}
          </span>
        ) : null}
        <span className="w-5 h-5 flex items-center justify-center text-blue-600 dark:text-blue-500">
          {active ? <CheckIcon className="h-5 w-5" aria-hidden="true" /> : null}
        </span>
        <button
          data-element-id="plugin-preset-edit-button"
          type="button"
          aria-label={i18n._({
            id: "N6j2JH",
            values: {
              0: preset.title,
            },
          })}
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "Wj4zia",
          })}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/10 dark:hover:bg-white/20 sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
          onClick={(t) => {
            t.stopPropagation();
            onEdit(preset);
          }}
        >
          <EditPencilIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
