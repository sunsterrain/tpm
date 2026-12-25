import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ConnectedSquaresIcon } from "../icons/ConnectedSquaresIcon.jsx";
import "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { OverlapRow } from "../components/common/OverlapRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
    <SplitRow
      role="menuitemradio"
      aria-checked={active}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-element-id="plugin-preset-menu-item"
      data-element-key={preset.id}
      data-tooltip-id={disabled && disabledReason ? "global" : undefined}
      data-tooltip-content={disabled ? disabledReason : undefined}
      gap="2"
      fullWidth
      textSize="base"
      px="2"
      py="1.5"
      group
      rounded="tenPx"
      transition="colors"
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
        <ConnectedSquaresIcon className="w-6 h-6 p-0.5 flex-none text-slate-600 dark:text-slate-400" />
        <Text truncate>{preset.title}</Text>
      </Row>
      <Row gap="1" fixedSize>
        <OverlapRow>
          {members.slice(0, 3).map((plugin) => (
            <Stack
              ringLine="white"
              layout="row"
              align="center"
              justify="center"
              rounded="full"
              fill="slatePlain"
              layer="10"
              className="p-[3px] dark:bg-slate-800"
              key={plugin.uuid}
            >
              <PluginIcon plugin={plugin} size="extra-small" />
            </Stack>
          ))}
        </OverlapRow>
        {members.length > 3 ? (
          <Text leading="none" scale="sm" tone="strong">
            +{members.length - 3}
          </Text>
        ) : null}
        <Text
          layout="row"
          box="5"
          tone="accent"
          justify="center"
          className="dark:text-blue-500"
        >
          {active ? <CheckIcon className="h-5 w-5" aria-hidden="true" /> : null}
        </Text>
        <Button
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
          variant="faint"
          layout="rowCenter"
          box="8"
          rounded="lg"
          className="sm:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity"
          onClick={(event) => {
            event.stopPropagation();
            onEdit(preset);
          }}
        >
          <EditPencilIcon className="w-4 h-4" />
        </Button>
      </Row>
    </SplitRow>
  );
}
