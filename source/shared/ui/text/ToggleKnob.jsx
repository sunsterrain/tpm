import { Text } from "../Text.jsx";

export function ToggleKnob(props) {
  return (
    <Text rounded="full" inlineBlock transition="all" clickThrough {...props} />
  );
}
