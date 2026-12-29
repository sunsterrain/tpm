import { joinClassNames } from "../../utils/joinClassNames.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrashIcon } from "../../icons/TrashIcon.tsx";
import { ConfirmationButton } from "../ConfirmationButton.tsx";

import { tooltip } from "../tooltip.ts";
import type { ComponentProps } from "react";

type ConfirmDeleteIconButtonProps = Omit<
  ComponentProps<typeof ConfirmationButton>,
  "tooltipText" | "iconLabel" | "onConfirmed"
> & {
  tooltipText: string;
  iconLabel?: string;
  onConfirmed?: () => void;
  className?: string;
};

/** A trash can on a card that asks "Sure?" before it deletes. */
export function ConfirmDeleteIconButton({
  tooltipText,
  iconLabel,
  ...props
}: ConfirmDeleteIconButtonProps) {
  const confirmLabel = i18n._("Click to confirm");
  return (
    <ConfirmationButton
      confirmText={() => (
        <span
          className="p-1.5 -m-1.5 text-sm font-medium block leading-4"
          aria-label={confirmLabel}
          {...tooltip(confirmLabel)}
        >
          <Trans id="Sure?" />
        </span>
      )}
      {...props}
      className={joinClassNames(
        "p-1.5 text-red-500 focus-visible:outline-red-500",
        props.className,
      )}
    >
      <span
        className="text-gray-400 block p-1.5 -m-1.5 hover:text-red-500 dark:hover:text-red-500"
        aria-label={iconLabel}
        {...tooltip(tooltipText)}
      >
        <TrashIcon className="w-[18px] h-[18px]" />
      </span>
    </ConfirmationButton>
  );
}
