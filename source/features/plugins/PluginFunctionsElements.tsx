import { Button } from "../../shared/ui/Button.tsx";
import { Preformatted } from "../../shared/ui/Preformatted.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function PluginsFunctionExpandButton(props: ButtonProps) {
  return (
    <Button
      rounded="xl"
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      border
      line="slateGlass"
      hoverFill="glassFaint"
      gap="3"
      py="3"
      {...props}
    />
  );
}

export function FunctionJsonView(props: TextProps) {
  return (
    <Preformatted
      tone="strong"
      fill="slate"
      scale="xs"
      rounded="xl"
      padding="3"
      mono
      scroll="x"
      wrapText="keep"
      {...props}
    />
  );
}
