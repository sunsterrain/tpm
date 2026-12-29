import { Button } from "../../shared/ui/Button.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function SsoLoadingRow(props: StackProps) {
  return <Stack layout="row" align="center" justify="center" padding="4" {...props} />;
}

export function OrgLoginForceReloginHelpButton(props: ButtonProps) {
  return (
    <Button
      tone="faint"
      noShrink
      className="hover:text-slate-600 dark:hover:text-slate-300"
      {...props}
    />
  );
}
