import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Button } from "../../../shared/ui/Button.tsx";
import { messageActionLabels } from "./messageActionLabels.ts";
import type { I18n } from "@lingui/core";
import type { MouseEvent, RefObject } from "react";

interface PinnedHeaderActionProps {
  item: Record<string, any>;
  buttonRef: RefObject<HTMLButtonElement | null>;
  runAction: (id: string, event: MouseEvent<HTMLButtonElement>) => void;
  i18n: I18n;
  options: any;
  shortcutNames: any;
  renderShortcut: (shortcutName: string) => string;
}

/** A header action the user keeps visible. */
export function PinnedHeaderAction({
  item,
  buttonRef,
  runAction,
  i18n,
  options,
  shortcutNames,
  renderShortcut,
}: PinnedHeaderActionProps) {
  return (
    <Button
      ref={item.id === "minimap" ? buttonRef : null}
      onClick={(event) => runAction(item.id, event)}
      data-element-key={item.id}
      data-element-id={item.dataElementID || item.id}
      variant="menu"
      className="dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-slate-500 rounded-lg font-semibold inline-flex items-center justify-center transition-all text-xs h-9 w-9 focus-visible:outline-offset-2 group"
      {...tooltip(
        i18n._(messageActionLabels[item.label]) +
          (options[shortcutNames[item.id]] ? ` (${renderShortcut(shortcutNames[item.id])})` : ""),
      )}
    >
      <item.icon className="w-[18px] h-[18px]" />
    </Button>
  );
}
