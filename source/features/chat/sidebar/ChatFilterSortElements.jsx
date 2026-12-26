import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { IconPopoverTrigger } from "../../../shared/ui/buttons/IconPopoverTrigger.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { Field } from "../../../shared/ui/Field.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { PopoverCard } from "../../../shared/ui/PopoverCard.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

export function ActiveFilterDot(props) {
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

export function ChatFilterSortMenu(props) {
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

export function NoResultsFoundText(props) {
  return <Paragraph scale="sm" layout="center" tone="body" py="4" {...props} />;
}

export function SortByCard(props) {
  return <Box tone="body" caps textSize="xs" weight="semibold" pt="1" px="2" {...props} />;
}

export function ChatFilterSortOption(props) {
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

export function ResetRow(props) {
  return <Row pt="2" borderTop line="slate" justify="end" gap="1" {...props} />;
}

export function ChatFilterTrigger({ alwaysDark, open, ...props }) {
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
