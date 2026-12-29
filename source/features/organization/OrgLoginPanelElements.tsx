import { MailIcon } from "../../shared/icons/MailIcon.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function OrgLoginAccountRow(props: StackProps) {
  return (
    <CenteredRow
      my="3"
      gap="2"
      rounded="xl"
      fill="slateMist"
      px="4"
      py="2.5"
      weight="semibold"
      extraClassName="text-slate-900 dark:bg-white/10 dark:text-white"
      {...props}
    />
  );
}

export function OrgLoginAccountIcon(props: ComponentProps<typeof MailIcon>) {
  return <MailIcon className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" {...props} />;
}
