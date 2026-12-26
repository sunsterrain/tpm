import { tooltip } from "../../../shared/ui/tooltip.js";
import { Button } from "../../../shared/ui/Button.jsx";
import { messageActionLabels } from "./messageActionLabels.js";

/** A header action the user keeps visible. */
export function PinnedHeaderAction({
  item,
  buttonRef,
  runAction,
  i18n,
  options,
  shortcutNames,
  renderShortcut,
}) {
  return (
    <Button
      ref={item.id === "minimap" ? buttonRef : null}
      onClick={(event) => runAction(item.id, event)}
      data-element-key={item.id}
      data-element-id={item.dataElementID || item.id}
      variant="menu"
      mutedWhenDisabled
      slateOutline
      rounded="lg"
      weight="semibold"
      layout="inlineCenter"
      transition="all"
      scale="xs"
      box="9"
      outlineOffset
      group
      {...tooltip(
        i18n._(messageActionLabels[item.label]) +
          (options[shortcutNames[item.id]] ? ` (${renderShortcut(shortcutNames[item.id])})` : ""),
      )}
    >
      <item.icon className="w-[18px] h-[18px]" />
    </Button>
  );
}
