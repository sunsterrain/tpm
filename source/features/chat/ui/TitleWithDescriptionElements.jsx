import { Box } from "../../../shared/ui/Box.jsx";

export function OptionTitleText({ active, ...props }) {
  return (
    <Box
      tone="black"
      fullWidth
      weight="medium"
      truncate
      className={active && "!text-white"}
      {...props}
    />
  );
}

export function OptionDescriptionText({ active, ...props }) {
  return (
    <Box
      tone="grayMuted"
      fullWidth
      textSize="xs"
      weight="normal"
      truncate
      className={active && "!text-gray-300"}
      {...props}
    />
  );
}
