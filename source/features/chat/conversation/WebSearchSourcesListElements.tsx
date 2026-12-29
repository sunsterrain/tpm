import { AvatarFrame } from "../../../shared/ui/layout/AvatarFrame.tsx";
import { Anchor } from "../../../shared/ui/Anchor.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";

export function WebSearchSourcesItem(props: TextProps) {
  return (
    <Anchor
      gap="2"
      flex
      transition="opacity"
      alignItems="start"
      noUnderline
      group
      className="hover:opacity-80"
      {...props}
    />
  );
}

export function SourceTitle({
  compact,
  ...props
}: Omit<StackProps, "compact"> & { compact: boolean }) {
  return (
    <Box
      tone="grayStrong"
      textSize="sm"
      weight="medium"
      truncate
      className={compact ? "" : "font-semibold"}
      {...props}
    />
  );
}

export function SourceOpenIconSlot(props: StackProps) {
  return (
    <Box
      mt="0.5"
      tone="grayFaint"
      transition="opacity"
      ms="auto"
      opacity="none"
      fixedSize
      className="group-hover:opacity-100 dark:text-gray-500"
      {...props}
    />
  );
}

export function WebSearchSourceCard({
  compact,
  ...props
}: Omit<StackProps, "compact"> & { compact: boolean }) {
  return (
    <Box
      fullWidth
      rounded="xl"
      className={
        compact
          ? "p-2 hover:bg-gray-100 dark:hover:bg-zinc-700"
          : "p-3 border border-gray-200 dark:border-zinc-800"
      }
      {...props}
    />
  );
}

export function WebSearchSourceIconFrame({
  compact,
  ...props
}: Omit<StackProps, "compact"> & { compact: boolean }) {
  return (
    <AvatarFrame
      overflow="hidden"
      fixedSize
      className={
        compact
          ? "w-5 h-5"
          : "w-9 h-9 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800"
      }
      {...props}
    />
  );
}

export function WebSearchSourceBody({
  compact,
  ...props
}: Omit<StackProps, "compact"> & { compact: boolean }) {
  return <Box space="1" mt="2" className={compact ? "ps-7" : "ps-12 space-y-2"} {...props} />;
}

export function WebSearchSourceExcerpt({
  compact,
  ...props
}: Omit<StackProps, "compact"> & { compact: boolean }) {
  return (
    <Box
      tone="grayLight"
      rounded="lg"
      textSize="xs"
      className={compact ? "line-clamp-2" : "p-2 bg-gray-50 dark:bg-zinc-900/50"}
      {...props}
    />
  );
}
