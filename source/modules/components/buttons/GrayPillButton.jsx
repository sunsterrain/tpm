import { Button } from "../ui/Button.jsx";

export function GrayPillButton(props) {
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
