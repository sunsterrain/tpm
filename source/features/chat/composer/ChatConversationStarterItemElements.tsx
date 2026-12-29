import { IconButton } from "../../../shared/ui/IconButton.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

export function ChatConversationStarterItemFrame(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      tone="strong"
      highlight="glassSoft"
      fill="inkFaint"
      transition="colors"
      className="dark:bg-white/5"
      fullWidth
      rounded="lg"
      extraClassName="line-clamp-2"
      py="2"
      px="3"
      textSize="sm"
      textAlign="start"
      gap="2"
      cursor="pointer"
      group
      {...props}
    />
  );
}

export function ChatConversationStarterEditButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      variant="menu"
      rounded="lg"
      layout="inlineCenter"
      transition="colors"
      box="square"
      compactFrom="medium"
      opacity="none"
      outlineColor="blue"
      className="group-hover:opacity-100 ring-1 ring-slate-400 dark:ring-white/20"
      {...props}
    />
  );
}
