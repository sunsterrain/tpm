import { Stack } from "../../shared/ui/Stack.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function SecurityMethodList(props: ComponentProps<"dl">) {
  return <dl className="mt-4 divide-y divide-slate-200 dark:divide-white/10 text-sm" {...props} />;
}

export function UserSecurityAddAuthenticatorTextLink(props: ButtonProps) {
  return (
    <TextLinkButton className="shrink-0 self-start -my-2.5 py-2.5 sm:self-center" {...props} />
  );
}

export function RecoveryCodesRow(props: StackProps) {
  return <WrappingRow align="center" justify="between" gapX="4" gapY="1" pt="3" {...props} />;
}

export function AccountSecurityLoadingSection(props: StackProps) {
  return (
    <Stack layout="row" className="min-h-[7.5rem]" align="center" justify="center" {...props} />
  );
}
