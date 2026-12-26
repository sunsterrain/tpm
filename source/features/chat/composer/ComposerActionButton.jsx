import { tooltip } from "../../../shared/ui/tooltip.ts";
import { composerActionButtonClasses } from "./composerActionButtonClasses.ts";

/** Icon button in the row under the message box. The label is also its tooltip. */
export function ComposerActionButton({ elementID, label, ref, onClick, children }) {
  return (
    <button
      data-element-id={elementID}
      ref={ref}
      aria-label={label}
      {...tooltip(label)}
      onClick={onClick}
      className={composerActionButtonClasses.default}
    >
      {children}
    </button>
  );
}
