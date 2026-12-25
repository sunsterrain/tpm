import { MailIcon } from "../account/AccountIconsAndCards.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

export function OrgLoginAccountRow(props) {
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

export function OrgLoginAccountIcon(props) {
  return (
    <MailIcon
      className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}
