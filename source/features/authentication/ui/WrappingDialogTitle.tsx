import { DialogTitleText } from "../../../shared/ui/DialogTitleText.tsx";
import type { DialogTitleTextProps } from "../../../shared/ui/DialogTitleText.tsx";

export function WrappingDialogTitle(props: DialogTitleTextProps) {
  return <DialogTitleText tone="strong" scale="xl" weight="semibold" breakWords {...props} />;
}
