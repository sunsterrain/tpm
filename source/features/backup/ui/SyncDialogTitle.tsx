import { DialogTitleText } from "../../../shared/ui/DialogTitleText.tsx";
import type { DialogTitleTextProps } from "../../../shared/ui/DialogTitleText.tsx";

export function SyncDialogTitle(props: DialogTitleTextProps) {
  return <DialogTitleText tone="grayStrong" scale="xl" weight="semibold" mt="5" {...props} />;
}
