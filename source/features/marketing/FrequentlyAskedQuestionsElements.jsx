import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { SummaryLine } from "../../shared/ui/SummaryLine.jsx";

export function QuestionSummary(props) {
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

export function QuestionChevron(props) {
  return (
    <ChevronDownIcon
      className="shrink-0 h-3 w-3 text-slate-600 dark:text-slate-300 group-open:rotate-180 transition-transform"
      {...props}
    />
  );
}

export function AnswerText(props) {
  return (
    <Paragraph
      tone="bodyLight"
      scale="base"
      className="pb-4 leading-7"
      {...props}
    />
  );
}
