import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function WorkspaceChangelogUpdateLinkFrame(props: TextProps) {
  return (
    <Anchor
      outline="blue"
      block
      rounded="xl"
      px="2.5"
      py="2"
      transition="colors"
      group
      className="hover:bg-slate-900/5 dark:hover:bg-white/10"
      {...props}
    />
  );
}

export function ChangelogUpdateTitle(props: ComponentProps<"h3">) {
  return (
    <h3
      className="line-clamp-2 text-sm font-semibold leading-5 text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400"
      {...props}
    />
  );
}

export function ChangelogUpdateDate(props: ComponentProps<"time">) {
  return (
    <time
      className="shrink-0 text-[11px] font-medium leading-5 text-slate-500 dark:text-slate-400"
      {...props}
    />
  );
}

export function ChangelogUpdateSummary(props: TextProps) {
  return (
    <Paragraph
      mt="0.5"
      layout="row"
      gap="1.5"
      scale="xs"
      className="leading-[18px]"
      tone="soft"
      {...props}
    />
  );
}

export function ChangelogUpdateTag(props: TextProps) {
  return <Text weight="medium" noShrink rounded="full" px="1.5" scale="tiny" {...props} />;
}
