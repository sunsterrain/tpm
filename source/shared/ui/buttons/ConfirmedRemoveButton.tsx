import { Trans } from "@lingui/react";
import { TrashIcon } from "../../icons/TrashIcon.tsx";
import { DangerConfirmationButton } from "./DangerConfirmationButton.tsx";

interface ConfirmedRemoveButtonProps {
  "data-element-id": string;
  onConfirmed: () => void;
}

/** A "Remove" button that asks "Sure?" before it does anything. */
export function ConfirmedRemoveButton(props: ConfirmedRemoveButtonProps) {
  return (
    <DangerConfirmationButton
      icon={<TrashIcon className="w-4 h-4" />}
      confirmText={() => (
        <>
          <TrashIcon className="w-4 h-4" />
          <span>
            <Trans id="Sure?" />
          </span>
        </>
      )}
      {...props}
    >
      <Trans id="Remove" />
    </DangerConfirmationButton>
  );
}
