import { Stack } from "../../../shared/ui/Stack.jsx";

export function ComboboxPopup(props) {
  return (
    <Stack
      layout="column"
      fill="popup"
      fullWidth
      position="absolute"
      padding="3"
      gapY="3"
      overflow="hidden"
      bordered
      antialiased
      line="slateLight"
      edges="start"
      shadow="lg"
      fitHeight
      className="dark:border-white/[15%] rounded-[18px] bottom-full"
      {...props}
    />
  );
}
