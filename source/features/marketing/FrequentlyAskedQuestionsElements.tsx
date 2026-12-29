import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function QuestionSummary(props: TextProps) {
  return (
    <SummaryLine
      marker="hidden"
      layout="start"
      py="4"
      flex
      fullWidth
      justify="between"
      alignItems="start"
      cursor="pointer"
      {...props}
    />
  );
}

export function QuestionChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className="shrink-0 h-3 w-3 text-slate-600 dark:text-slate-300 group-open:rotate-180 transition-transform"
      {...props}
    />
  );
}

export function AnswerText(props: TextProps) {
  return <Paragraph tone="bodyLight" scale="base" className="pb-4 leading-7" {...props} />;
}
