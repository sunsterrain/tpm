import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";

export function ProviderSettingsCardAdvancedButton(props) {
  return (
    <Button
      weight="semibold"
      layout="row"
      gap="1.5"
      scale="xs"
      tone="link"
      fadedWhenDisabled
      {...props}
    />
  );
}

export function ProviderOptionalSettings(props) {
  return (
    <Box
      line="slateGlass"
      space="4"
      pt="3"
      ps="4"
      ms="1.5"
      sideLine="start"
      {...props}
    />
  );
}
