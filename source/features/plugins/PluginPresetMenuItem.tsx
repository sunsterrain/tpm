import { tooltip } from "../../shared/ui/tooltip.ts";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { i18n } from "@lingui/core";

import { OverlapRow } from "./ui/OverlapRow.tsx";
import { OverlappingIconBadge } from "./ui/OverlappingIconBadge.tsx";
import { PluginMenuRow } from "./ui/PluginMenuRow.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { ConnectedSquaresIcon } from "../../shared/icons/ConnectedSquaresIcon.tsx";

import type { SetStateAction } from "react";

function PluginPresetEditButton(props: ButtonProps) {
  return (
    <Button
      variant="faint"
      className="flex items-center justify-center h-8 w-8 rounded-lg sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
      {...props}
    />
  );
}

interface PluginPresetMenuItemProps {
  preset: any;
  members: any[];
  active: boolean | string;
  disabled?: boolean;
  disabledReason: string;
  onApply: (value: string) => void;
  onEdit: (preset: SetStateAction<{ title: string; pluginUUIDs: string[] } | null>) => void;
}

export function PluginPresetMenuItem({
  preset,
  members,
  active,
  disabled = false,
  disabledReason,
  onApply,
  onEdit,
}: PluginPresetMenuItemProps) {
  return (
    <PluginMenuRow
      role="menuitemradio"
      aria-checked={active as boolean}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-element-id="plugin-preset-menu-item"
      data-element-key={preset.id}
      data-tooltip-id={disabled && disabledReason ? "global" : undefined}
      data-tooltip-content={disabled ? disabledReason : undefined}
      className={`group sm:text-sm ${active ? "font-semibold" : "font-normal"}`}
      focusStyle="keyboard"
      disabled={disabled}
      onClick={() => {
        if (!disabled) {
          onApply(preset);
        }
      }}
      onKeyDown={(event) => {
        if (!(disabled || (event.key !== "Enter" && event.key !== " "))) {
          event.preventDefault();
          event.stopPropagation();
          onApply(preset);
        }
      }}
    >
      <div className="flex items-center gap-2 min-w-0">
        <ConnectedSquaresIcon className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400" />
        <span className="truncate">{preset.title}</span>
      </div>
      <div className="flex items-center gap-1 flex-none">
        <OverlapRow>
          {members.slice(0, 3).map((plugin) => (
            <OverlappingIconBadge key={plugin.uuid}>
              <PluginIcon plugin={plugin} size="extra-small" />
            </OverlappingIconBadge>
          ))}
        </OverlapRow>
        {members.length > 3 ? (
          <span className="leading-none text-sm text-slate-900 dark:text-white">
            +{members.length - 3}
          </span>
        ) : null}
        <span className="flex items-center h-5 w-5 text-blue-600 justify-center dark:text-blue-500">
          {active ? <CheckIcon className="w-5 h-5" aria-hidden="true" /> : null}
        </span>
        <PluginPresetEditButton
          data-element-id="plugin-preset-edit-button"
          type="button"
          aria-label={i18n._("Edit {0}", {
            0: preset.title,
          })}
          {...tooltip(i18n._("Edit preset"))}
          onClick={(event) => {
            event.stopPropagation();
            onEdit(preset);
          }}
        >
          <EditPencilIcon className="w-4 h-4" />
        </PluginPresetEditButton>
      </div>
    </PluginMenuRow>
  );
}
