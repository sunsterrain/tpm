import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";

import "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Row } from "../components/ui/Row.jsx";

import { Text } from "../components/ui/Text.jsx";
import { OverlapRow } from "../components/common/OverlapRow.jsx";

import { OverlappingIconBadge } from "../components/layout/OverlappingIconBadge.jsx";
import { PluginMenuRow } from "../components/layout/PluginMenuRow.jsx";
import {
  PluginPresetEditButton,
  PresetActiveMark,
  PresetIcon,
} from "./PluginPresetMenuItemElements.jsx";
export function PluginPresetMenuItem({
  preset,
  members,
  active,
  disabled = false,
  disabledReason,
  onApply,
  onEdit,
}) {
  return (
    <PluginMenuRow
      role="menuitemradio"
      aria-checked={active}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-element-id="plugin-preset-menu-item"
      data-element-key={preset.id}
      data-tooltip-id={disabled && disabledReason ? "global" : undefined}
      data-tooltip-content={disabled ? disabledReason : undefined}
      group
      weight={active ? "semibold" : "normal"}
      className={joinClassNames(
        "sm:text-sm outline-none focus-visible:bg-slate-900/10 dark:focus-visible:bg-white/20",
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25",
      )}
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
      <Row gap="2" minZero>
        <PresetIcon />
        <Text truncate>{preset.title}</Text>
      </Row>
      <Row gap="1" fixedSize>
        <OverlapRow>
          {members.slice(0, 3).map((plugin) => (
            <OverlappingIconBadge key={plugin.uuid}>
              <PluginIcon plugin={plugin} size="extra-small" />
            </OverlappingIconBadge>
          ))}
        </OverlapRow>
        {members.length > 3 ? (
          <Text leading="none" scale="sm" tone="strong">
            +{members.length - 3}
          </Text>
        ) : null}
        <PresetActiveMark>
          {active ? <CheckIcon className="h-5 w-5" aria-hidden="true" /> : null}
        </PresetActiveMark>
        <PluginPresetEditButton
          data-element-id="plugin-preset-edit-button"
          type="button"
          aria-label={i18n._({
            id: "N6j2JH" /* Edit {0} */,
            values: {
              0: preset.title,
            },
          })}
          data-tooltip-id="global"
          data-tooltip-content={i18n._({
            id: "Wj4zia" /* Edit preset */,
          })}
          onClick={(event) => {
            event.stopPropagation();
            onEdit(preset);
          }}
        >
          <EditPencilIcon className="w-4 h-4" />
        </PluginPresetEditButton>
      </Row>
    </PluginMenuRow>
  );
}
