import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

export function PricingSaleCopyCodeButton(props: ButtonProps) {
  return (
    <Button
      rounded="md"
      weight="semibold"
      transition="colors"
      scale="xs"
      border
      outlineOffset
      ring
      tone="white"
      outlineColor="white"
      outlineWidth="2"
      px="1.5"
      className="inline-grid border-dashed border-white/70 bg-white/15 py-0.5 font-mono hover:bg-white/25"
      {...props}
    />
  );
}
