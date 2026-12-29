import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function CodeBlockButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      layout="inlineRow"
      gap="1.5"
      scale="xs"
      padding="slim"
      position="relative"
      insetRing
      {...props}
    />
  );
}
