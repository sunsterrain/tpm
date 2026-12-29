import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function AdminTrainingDataAddFilesButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      layout="inlineCenter"
      gap="1"
      transition="all"
      noShrink
      disabledCursor
      padding="y1"
      tone="accentLight"
      px="1"
      disabledTone="gray"
      className="hover:text-blue-600"
      {...props}
    />
  );
}
