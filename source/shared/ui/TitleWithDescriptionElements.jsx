import { Box } from "./Box.jsx";

export function OptionTitleText(props) {
  return <Box tone="black" fullWidth weight="medium" truncate {...props} />;
}

export function OptionDescriptionText(props) {
  return (
    <Box
      tone="grayMuted"
      fullWidth
      textSize="xs"
      weight="normal"
      truncate
      {...props}
    />
  );
}
