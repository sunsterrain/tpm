import type { ComponentProps } from "react";
import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.ts";
import classNames from "classnames";
import { RuleLine } from "../ui/RuleLine.tsx";

function HistoryDateText(props: ComponentProps<"span">) {
  return (
    <span
      className="antialiased min-w-none sm:min-w-[240px] text-xs text-center px-2 leading-[18px] text-slate-600 dark:text-slate-400"
      {...props}
    />
  );
}

interface ChatStartDateProps {
  startedAt: string | number | Date | undefined;
  contentWidth: string | number;
}

/** The date the chat started, between two lines above the first message. */
export function ChatStartDate({ startedAt, contentWidth }: ChatStartDateProps) {
  return (
    <div
      data-element-id="chat-date-info"
      className={classNames(
        "flex justify-center gap-x-2 px-4 my-4 first:mt-0 items-center mx-auto",
      )}
      style={{
        maxWidth: contentWidth,
      }}
    >
      <RuleLine />
      <HistoryDateText>
        {startedAt ? formatLocalizedDate(new Date(startedAt), "dd MMM yyyy") : null}
      </HistoryDateText>
      <RuleLine />
    </div>
  );
}
