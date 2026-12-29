import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

export function ChatInputActionsRow(props: ComponentProps<typeof SplitRow>) {
  return <SplitRow gap="2" fullWidth px="1" py="1" {...props} />;
}
