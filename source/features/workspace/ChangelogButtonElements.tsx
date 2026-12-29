import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { PopoverCardProps } from "../../shared/ui/PopoverCard.tsx";
import type { PopoverTriggerProps } from "../../shared/ui/PopoverTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function getColors({ open, alwaysDark }: { open: boolean; alwaysDark: boolean }) {
  if (alwaysDark) {
    return open ? "text-white bg-white/20" : "text-white/70 sm:hover:bg-white/20";
  }
  return open
    ? "text-slate-900 bg-slate-900/20 dark:text-white dark:bg-white/20"
    : "text-slate-900/70 sm:hover:bg-slate-900/20 dark:text-white/70 sm:dark:hover:bg-white/20";
}

type WorkspaceChangelogButtonProps = Omit<PopoverTriggerProps, "open" | "alwaysDark"> & {
  open: boolean;
  alwaysDark: boolean;
};

export function WorkspaceChangelogButton({
  open,
  alwaysDark,
  ...props
}: WorkspaceChangelogButtonProps) {
  return (
    <PopoverTrigger
      layout="rowCenter"
      box="9"
      rounded="tenPx"
      transition="colors"
      cursor="default"
      noShrink
      position="relative"
      noOutline
      className={getColors({ open, alwaysDark })}
      {...props}
    />
  );
}

export function ChangelogDotFrame(props: TextProps) {
  return <Text box="2" flex position="absolute" className="bottom-1.5 end-1.5" {...props} />;
}

export function ChangelogDot(props: TextProps) {
  return (
    <Text
      position="relative"
      layout="inlineFlex"
      box="2"
      rounded="full"
      extraClassName="bg-blue-500"
      {...props}
    />
  );
}

export function WorkspaceChangelogPanel({
  small,
  ...props
}: Omit<PopoverCardProps, "small"> & { small: boolean }) {
  return (
    <PopoverCard
      surface="popup"
      layout="column"
      rounded="2xl"
      layer="70"
      className={joinClassNames(
        "[--anchor-gap:20px] [--anchor-padding:8px]",
        small ? "md:[--anchor-gap:15px]" : "md:[--anchor-gap:25px]",
      )}
      {...props}
    />
  );
}
