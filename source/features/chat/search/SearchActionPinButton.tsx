import { i18n } from "@lingui/core";
import { PinActionButton } from "../ui/PinActionButton.tsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.tsx";
import { PinnedIcon } from "../ui/PinnedIcon.tsx";

interface SearchActionPinButtonProps {
  actionID: string;
  hiddenInputActions: string[];
  setHiddenInputActions: (update: (previousActionIDs: any[]) => any[]) => void;
  "data-element-id": string;
  className?: string;
}

/** Shows an action in the message box, or takes it off again. */
export function SearchActionPinButton({
  actionID,
  hiddenInputActions,
  setHiddenInputActions,
  ...buttonProps
}: SearchActionPinButtonProps) {
  const isHidden = hiddenInputActions.includes(actionID);
  return (
    <PinActionButton
      aria-label={isHidden ? i18n._("Pin this action") : i18n._("Unpin this action")}
      onPointerDown={(event) => {
        event.stopPropagation();
        event.preventDefault();
        setHiddenInputActions((previousActionIDs) =>
          previousActionIDs.includes(actionID)
            ? previousActionIDs.filter((previousActionID) => previousActionID !== actionID)
            : [...previousActionIDs, actionID],
        );
      }}
      onClick={(event) => {
        event.stopPropagation();
      }}
      {...buttonProps}
    >
      {isHidden ? <UnpinnedIcon /> : <PinnedIcon />}
    </PinActionButton>
  );
}
