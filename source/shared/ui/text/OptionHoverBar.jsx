import { Text } from "../Text.jsx";

/** Rounded bar behind an option, filled while the option has focus. */
export function OptionHoverBar({ highlighted, ...props }) {
  return (
    <Text
      underneath="hover"
      layout="row"
      rounded="xl"
      position="absolute"
      fullWidth
      edges="row"
      pe="2"
      insetTo="end"
      behind
      fill={highlighted ? "slateGlassRow" : undefined}
      {...props}
    />
  );
}
