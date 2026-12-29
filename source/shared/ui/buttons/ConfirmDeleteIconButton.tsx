import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrashIcon } from "../../icons/TrashIcon.tsx";
import { ConfirmationButton } from "../ConfirmationButton.tsx";
import { DeleteConfirmText } from "../text/DeleteConfirmText.tsx";
import { DeleteIconSlot } from "../text/DeleteIconSlot.tsx";
import { tooltip } from "../tooltip.ts";
import type { ComponentProps } from "react";

type ConfirmDeleteIconButtonProps = Omit<
  ComponentProps<typeof ConfirmationButton>,
  "tooltipText" | "iconLabel" | "onConfirmed"
> & {
  tooltipText: string;
  iconLabel?: string;
  onConfirmed?: () => void;
};

/** A trash can on a card that asks "Sure?" before it deletes. */
export function ConfirmDeleteIconButton({
  tooltipText,
  iconLabel,
  ...props
}: ConfirmDeleteIconButtonProps) {
  const confirmLabel = i18n._({ id: "BTpdhg" /* Click to confirm */ });
  return (
    <ConfirmationButton
      padding="iconLg"
      tone="error"
      outlineColor="red"
      confirmText={() => (
        <DeleteConfirmText aria-label={confirmLabel} {...tooltip(confirmLabel)}>
          <Trans id="Aqw8Kb" /* Sure? */ />
        </DeleteConfirmText>
      )}
      {...props}
    >
      <DeleteIconSlot aria-label={iconLabel} {...tooltip(tooltipText)}>
        <TrashIcon size="18px" />
      </DeleteIconSlot>
    </ConfirmationButton>
  );
}
