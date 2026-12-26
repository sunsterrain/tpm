import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.jsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";

/** Icon button in the row under the message box. The label is also its tooltip. */
export function ComposerActionButton({ elementID, label, ref, onClick, children }) {
  return (
    <ComposerIconButton
      data-element-id={elementID}
      ref={ref}
      aria-label={label}
      {...tooltip(label)}
      onClick={onClick}
    >
      {children}
    </ComposerIconButton>
  );
}
