import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ModelSettingsContextLimitResetButton(props: ComponentProps<typeof LinkButton>) {
  return <LinkButton variant="linkAuto" weight="semibold" scale="xs" antialiased {...props} />;
}

export function ContextLimitHint(props: StackProps) {
  return <Stack textSize="xs" tone="body" mt="1" mb="2" {...props} />;
}

export function SafetyCategoryList(props: StackProps) {
  return <Stack layout="column" line="slate" gapY="4" mt="4" ps="4" sideLine="start" {...props} />;
}

export function ParameterPresetGrid(props: ComponentProps<typeof ResponsiveGrid>) {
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
