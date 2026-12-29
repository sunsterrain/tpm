import { Button } from "../../shared/ui/Button.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function PluginsManagerSkillSignInButton(props: ButtonProps) {
  return (
    <Button
      rounded="lg"
      className="bg-white/95"
      padding="cozy"
      scale="sm"
      weight="semibold"
      extraClassName="text-red-700 hover:bg-white"
      {...props}
    />
  );
}

export function PluginManagerColumns(props: StackProps) {
  return (
    <Column
      align="start"
      justify="start"
      gap="6"
      responsiveRow
      className="sm:flex-1 sm:min-h-0"
      {...props}
    />
  );
}
