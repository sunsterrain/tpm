import { Box } from "../../../shared/ui/Box.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { PillButton } from "../../../shared/ui/PillButton.tsx";
import { Preformatted } from "../../../shared/ui/Preformatted.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ResponseCodeBlockCopyButton(props: ButtonProps) {
  return (
    <Button
      rounded="full"
      layout="row"
      gap="1"
      scale="xs"
      padding="tight"
      tone="grayStrong"
      className="dark:bg-gray-900 font-light font-sans select-none"
      {...props}
    />
  );
}

export function ResponseCodeBlockCodepenButton(props: ComponentProps<typeof PillButton>) {
  return (
    <PillButton
      variant="menu"
      layout="rowCenter"
      transition="all"
      className="mb-2 sm:mb-0 ring-1 ring-inset ring-slate-400 dark:ring-slate-600 font-sans"
      {...props}
    />
  );
}

export function RetryCard(props: StackProps) {
  return (
    <Box position="relative" my="4" className="not-prose group/mermaid font-sans" {...props} />
  );
}

export function RetrySection(props: StackProps) {
  return (
    <Stack
      edges="topEnd"
      layout="row"
      align="center"
      gap="1"
      position="absolute"
      padding="1"
      rounded="lg"
      layer="10"
      shadow="sm"
      transition="opacity"
      clickThrough
      opacity="none"
      className="bg-white/95 empty:hidden group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 dark:bg-slate-800/95 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
      {...props}
    />
  );
}

export function DiagramErrorMessage(props: StackProps) {
  return (
    <Stack px="3" pt="10" textSize="sm" className="text-amber-700 dark:text-amber-300" {...props} />
  );
}

export function DiagramSource(props: TextProps) {
  return (
    <Preformatted
      tone="ink"
      scale="xs"
      rounded="lg"
      padding="4"
      fill="slateFaint"
      leading="relaxed"
      scroll="auto"
      wrapText="keep"
      maxHeight="96"
      flushMargin
      className="pt-12 dark:bg-slate-900/50"
      {...props}
    />
  );
}
