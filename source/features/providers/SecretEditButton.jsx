import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { tooltip } from "../../shared/ui/tooltip.ts";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { secretEditButtonClasses } from "./providerSettingsConstants.ts";

/** Pencil button that clears a saved secret so a new one can be typed. */
export function SecretEditButton({ label, pullsToEdge, ...rest }) {
  return (
    <button
      type="button"
      className={joinClassNames("shrink-0", pullsToEdge ? "-me-2" : "", secretEditButtonClasses)}
      {...tooltip(label)}
      aria-label={label}
      {...rest}
    >
      <EditPencilIcon size="5" />
    </button>
  );
}
