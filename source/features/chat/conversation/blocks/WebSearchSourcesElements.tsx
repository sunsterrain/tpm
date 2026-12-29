import { Button } from "../../../../shared/ui/Button.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";

export function WebSearchSourcesFrame(props: ButtonProps) {
  return (
    <Button
      layout="inlineRow"
      padding="cozy"
      tone="grayQuiet"
      line="zinc"
      rounded="full"
      weight="semibold"
      gap="2"
      scale="sm"
      border
      fill="grayFaint"
      maxWidth="full"
      className="mt-3 dark:bg-zinc-900/40 hover:bg-gray-100 dark:hover:bg-zinc-900/70 active:bg-gray-200 dark:active:bg-zinc-900"
      {...props}
    />
  );
}

export function SourceFavicon(props: TextProps) {
  return (
    <Text
      layout="row"
      fill="raised"
      line="zinc"
      box="6"
      rounded="full"
      border
      overflowHidden
      justify="center"
      {...props}
    />
  );
}
