import { Stack } from "../Stack.jsx";

export function ScrollingPane(props) {
  return <Stack grow overflow="yAuto" minHeightZero scrollbar {...props} />;
}
