import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ConfirmationButton.jsx";
import { DeleteConfirmText } from "../text/DeleteConfirmText.jsx";
import { DeleteIconSlot } from "../text/DeleteIconSlot.jsx";
import { tooltip } from "../tooltip.ts";

/** A trash can on a card that asks "Sure?" before it deletes. */
export function ConfirmDeleteIconButton({ tooltipText, iconLabel, ...props }) {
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
        <TrashIcon className="h-[18px] w-[18px]" />
      </DeleteIconSlot>
    </ConfirmationButton>
  );
}
