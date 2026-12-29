import { Trans } from "@lingui/react";
import { IndentedColumn } from "./ui/IndentedColumn.tsx";

import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import type { ReactNode } from "react";

const CHAT_AGES_IN_HOURS = [
  { hours: 24, labelId: "24 hours" },
  { hours: 48, labelId: "48 hours" },
  { hours: 72, labelId: "3 days" },
  { hours: 168, labelId: "1 week" },
  { hours: 336, labelId: "2 weeks" },
  { hours: 504, labelId: "3 weeks" },
  { hours: 720, labelId: "1 month" },
  { hours: 1440, labelId: "2 months" },
  { hours: 2160, labelId: "3 months" },
];

interface ChatAgeSelectFieldProps {
  label: ReactNode;
  elementId: string;
  value: string | number | string[];
  onChangeValue: (nextStateOrUpdater: number) => void;
}

/** "Older than" choice for automatic archiving and deletion of chats. */
export function ChatAgeSelectField({
  label,
  elementId,
  value,
  onChangeValue,
}: ChatAgeSelectFieldProps) {
  return (
    <IndentedColumn>
      <div className="text-sm text-slate-900 dark:text-white">{label}</div>
      <InsetSelectField
        data-element-id={elementId}
        value={value}
        onChange={(event) => {
          onChangeValue(Number(event.target.value));
        }}
      >
        {CHAT_AGES_IN_HOURS.map(({ hours, labelId }) => (
          <option value={hours} key={hours}>
            <Trans id={labelId} />
          </option>
        ))}
      </InsetSelectField>
    </IndentedColumn>
  );
}
