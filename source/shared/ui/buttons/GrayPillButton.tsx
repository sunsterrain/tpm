import { Button } from "../Button.tsx";
import type { ButtonProps } from "../Button.tsx";

export function GrayPillButton(props: ButtonProps) {
  return (
    <Button
      padding="tight"
      tone="grayQuiet"
      fill="grayDim"
      hoverFill="grayStrong"
      hoverTone="black"
      rounded="full"
      weight="medium"
      transition="all"
      scale="xs"
      wrap="nowrap"
      outlineOffset
      blockedWhenDisabled
      ms="auto"
      outlineColor="blueBright"
      disabledTone="pale"
      className="disabled:select-none"
      {...props}
    />
  );
}
