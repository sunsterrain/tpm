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
      data-tooltip-id="global"
      data-tooltip-content={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      fill={active ? "grayZincStrong" : undefined}
    >
      {children}
    </ToolbarToggleButton>
  );
}
