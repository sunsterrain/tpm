import { formatLocalizedDate } from "../../../shared/utils/formatLocalizedDate.ts";
import classNames from "classnames";
import { RuleLine } from "../ui/RuleLine.tsx";
import { HistoryDateText } from "./HistoryDateText.tsx";

interface ChatStartDateProps {
  startedAt: string | number | Date;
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
