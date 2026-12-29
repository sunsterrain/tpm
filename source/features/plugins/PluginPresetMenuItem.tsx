import { tooltip } from "../../shared/ui/tooltip.ts";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { i18n } from "@lingui/core";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { OverlapRow } from "./ui/OverlapRow.tsx";
import { OverlappingIconBadge } from "./ui/OverlappingIconBadge.tsx";
import { PluginMenuRow } from "./ui/PluginMenuRow.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { ConnectedSquaresIcon } from "../../shared/icons/ConnectedSquaresIcon.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { SetStateAction, ComponentProps } from "react";

function PresetIcon(props: ComponentProps<typeof ConnectedSquaresIcon>) {
  return (
    <ConnectedSquaresIcon
      className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

function PresetActiveMark(props: TextProps) {
  return (
    <Text
      layout="row"
      box="5"
      tone="accent"
      justify="center"
      className="dark:text-blue-500"
      {...props}
    />
  );
}

function PluginPresetEditButton(props: ButtonProps) {
  return (
    <Button
      variant="faint"
      layout="rowCenter"
      box="8"
      rounded="lg"
      className="sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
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
      group
      weight={active ? "semibold" : "normal"}
      textSizeSm="sm"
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
          {active ? <CheckIcon size="5" aria-hidden="true" /> : null}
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
          {...tooltip(
            i18n._({
              id: "Wj4zia" /* Edit preset */,
            }),
          )}
          onClick={(event) => {
            event.stopPropagation();
            onEdit(preset);
          }}
        >
          <EditPencilIcon size="4" />
        </PluginPresetEditButton>
      </Row>
    </PluginMenuRow>
  );
}
