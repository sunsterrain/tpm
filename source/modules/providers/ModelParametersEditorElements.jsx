import { LinkButton } from "../components/ui/LinkButton.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function ModelSettingsContextLimitResetButton(props) {
  return (
    <LinkButton
      variant="linkAuto"
      weight="semibold"
      scale="xs"
      antialiased
      {...props}
    />
  );
}

export function ContextLimitHint(props) {
  return <Stack textSize="xs" tone="body" mt="1" mb="2" {...props} />;
}

export function SafetyCategoryList(props) {
  return (
    <Stack
      layout="column"
      line="slate"
      gapY="4"
      mt="4"
      ps="4"
      sideLine="start"
      {...props}
    />
  );
}

export function ParameterPresetGrid(props) {
  return (
    <ResponsiveGrid
      columns={6}
      fullWidth
      weight="semibold"
      className="text-slate-600 dark:text-slate-400"
      textSize="xs"
      {...props}
    />
  );
}
