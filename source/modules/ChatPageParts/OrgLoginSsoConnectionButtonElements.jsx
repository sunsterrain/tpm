import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function SsoLoadingRow(props) {
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      padding="4"
      {...props}
    />
  );
}

export function OrgLoginForceReloginHelpButton(props) {
  return (
    <Button
      tone="faint"
      noShrink
      className="hover:text-slate-600 dark:hover:text-slate-300"
      {...props}
    />
  );
}
