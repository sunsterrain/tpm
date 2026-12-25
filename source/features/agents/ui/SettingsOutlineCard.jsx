import { Stack } from "../../../shared/ui/Stack.jsx";

export function SettingsOutlineCard(props) {
  return (
    <Stack
      rounded="2xl"
      bordered
      line="slateLight"
      padding="4"
      extraClassName="dark:border-slate-700"
      paddingSm="5"
      {...props}
    />
  );
}
