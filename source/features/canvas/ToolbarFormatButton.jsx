import { tooltip } from "../../shared/ui/tooltip.js";
import { ToolbarToggleButton } from "./ToolbarToggleButton.jsx";

export function ToolbarFormatButton({
  label,
  active,
  disabled,
  onClick,
  children,
}) {
  return (
    <ToolbarToggleButton
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      {...tooltip(label)}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      fill={active ? "grayZincStrong" : undefined}
    >
      {children}
    </ToolbarToggleButton>
  );
}
