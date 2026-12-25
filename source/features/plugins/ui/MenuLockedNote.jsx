import { Stack } from "../../../shared/ui/Stack.jsx";

export function MenuLockedNote(props) {
  return (
    <Stack
      padding="2"
      textSize="sm"
      weight="semibold"
      className="text-gray-600 dark:text-slate-400"
      {...props}
    />
  );
}
