import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function TestimonialBox(props: StackProps) {
  return (
    <Box
      space="4"
      padding="4"
      rounded="2xl"
      mb="4"
      bordered
      cursor="default"
      fill="white"
      shadow="sm"
      className="break-inside-avoid border-slate-900/10 dark:bg-black dark:border-white/15"
      {...props}
    />
  );
}

export function TestimonialCardTestimonialAvatar(props: StackProps) {
  return (
    <Box
      box="7"
      noShrink
      rounded="full"
      overflow="hidden"
      fill="slateMist"
      className="dark:bg-slate-800"
      {...props}
    />
  );
}

export function TestimonialRating(props: StackProps) {
  return <Column ms="auto" className="fade-in" noShrink align="end" gap="1.5" {...props} />;
}

export function TestimonialSourceBadge({
  onBlue,
  ...props
}: Omit<TextProps, "onBlue"> & { onBlue: boolean }) {
  return (
    <InlineRow
      noShrink
      justify="center"
      box="3.5"
      className={onBlue ? "bg-blue-950 rounded-full overflow-hidden" : ""}
      {...props}
    />
  );
}
