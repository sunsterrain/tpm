import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function SaveAiCharacterChangesButton(props: ButtonProps) {
  return (
    <Button
      data-element-id="save-ai-character-changes-button"
      variant="primaryFlat"
      rounded="md"
      weight="medium"
      layout="inlineRow"
      gap="1"
      transition="colors"
      scale="sm"
      padding="md"
      wrap="nowrap"
      border
      disabledCursor
      className="border-transparent shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:bg-gray-400 dark:focus-visible:ring-offset-black"
      {...props}
    />
  );
}
