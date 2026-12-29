import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconPopoverTrigger } from "../../../shared/ui/buttons/IconPopoverTrigger.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Field } from "../../../shared/ui/Field.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { PopoverCard } from "../../../shared/ui/PopoverCard.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { PopoverCardProps } from "../../../shared/ui/PopoverCard.tsx";
import type { PopoverTriggerProps } from "../../../shared/ui/PopoverTrigger.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function ActiveFilterDot(props: TextProps) {
  return (
    <Text
      box="2"
      rounded="full"
      position="absolute"
      fill="orange"
      className="bottom-2 end-2"
      {...props}
    />
  );
}

export function ChatFilterSortMenu(props: PopoverCardProps) {
  return (
    <PopoverCard
      surface="popup"
      rounded="xl"
      padding="2"
      anchorGap="4"
      layer="60"
      smooth
      {...props}
    />
  );
}

export function NoResultsFoundText(props: TextProps) {
  return <Paragraph scale="sm" layout="center" tone="body" py="4" {...props} />;
}

export function SortByCard(props: StackProps) {
  return <Box tone="body" caps textSize="xs" weight="semibold" pt="1" px="2" {...props} />;
}

export function ChatFilterSortOption(props: FieldProps) {
  return (
    <Field
      w="5"
      fill="slatePlain"
      focusRing="blueStrong"
      className="h-5 border-slate-400 text-blue-600 cursor-pointer"
      {...props}
    />
  );
}

export function ResetRow(props: ComponentProps<typeof Row>) {
  return <Row pt="2" borderTop line="slate" justify="end" gap="1" {...props} />;
}

type ChatFilterTriggerProps = Omit<PopoverTriggerProps, "alwaysDark" | "open"> & {
  alwaysDark: boolean;
  open: boolean;
};

export function ChatFilterTrigger({ alwaysDark, open, ...props }: ChatFilterTriggerProps) {
  return (
    <IconPopoverTrigger
      position="relative"
      className={joinClassNames(
        alwaysDark
          ? "text-white sm:hover:bg-white/20"
          : "text-slate-900 sm:hover:bg-slate-900/20 dark:text-white sm:dark:hover:bg-white/20",
        alwaysDark ? (open ? "bg-white/25" : "") : open ? "bg-slate-900/25 dark:bg-white/25" : "",
      )}
      {...props}
    />
  );
}
