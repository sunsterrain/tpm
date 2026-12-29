import { Column } from "../../shared/ui/Column.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function ProviderSettingsCardAdvancedButton(props: ButtonProps) {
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

export function ProviderOptionalSettings(props: StackProps) {
  return <Box line="slateGlass" space="4" pt="3" ps="4" ms="1.5" sideLine="start" {...props} />;
}

export function ProviderSettingsFrame({
  plain,
  ...props
}: Omit<StackProps, "plain"> & { plain: boolean }) {
  return (
    <Column
      as="form"
      gap="2"
      className={
        plain
          ? ""
          : "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-transparent"
      }
      {...props}
    />
  );
}
