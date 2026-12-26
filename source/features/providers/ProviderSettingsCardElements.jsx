import { Column } from "../../shared/ui/Column.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { Button } from "../../shared/ui/Button.jsx";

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
  return <Box line="slateGlass" space="4" pt="3" ps="4" ms="1.5" sideLine="start" {...props} />;
}

export function ProviderSettingsFrame({ plain, ...props }) {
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
