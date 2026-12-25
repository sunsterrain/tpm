import { Stack } from "../../../shared/ui/Stack.jsx";

export function OverlappingIconBadge(props) {
  return (
    <Stack
      ringLine="white"
      layout="row"
      align="center"
      justify="center"
      rounded="full"
      fill="slatePlain"
      layer="10"
      className="p-[3px] dark:bg-slate-800"
      {...props}
    />
  );
}
