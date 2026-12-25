import { Stack } from "../../components/ui/Stack.jsx";
import { TextLinkButton } from "../../components/ui/TextLinkButton.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";

export function AuthenticatorAppdl(props) {
  return (
    <dl
      className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm"
      {...props}
    />
  );
}

export function UserSecurityAddAuthenticatorTextLink(props) {
  return (
    <TextLinkButton
      className="shrink-0 self-start -my-2.5 py-2.5 sm:self-center"
      {...props}
    />
  );
}

export function RecoveryCodesRow(props) {
  return (
    <WrappingRow
      align="center"
      justify="between"
      gapX="4"
      gapY="1"
      pt="3"
      {...props}
    />
  );
}

export function AccountSecurityLoadingSection(props) {
  return (
    <Stack
      layout="row"
      className="min-h-[7.5rem]"
      align="center"
      justify="center"
      {...props}
    />
  );
}
