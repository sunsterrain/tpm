import { Button } from "../components/ui/Button.jsx";
import { Preformatted } from "../components/ui/Preformatted.jsx";

export function PluginsFunctionExpandButton(props) {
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

export function FunctionJsonView(props) {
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
