import { Trans } from "@lingui/react";
import { IndentedColumn } from "./ui/IndentedColumn.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { InsetSelectField } from "../../shared/ui/fields/InsetSelectField.tsx";
import type { ReactNode } from "react";

const CHAT_AGES_IN_HOURS = [
  { hours: 24, labelId: "VaA9mu" /* 24 hours */ },
  { hours: 48, labelId: "UtXEjp" /* 48 hours */ },
  { hours: 72, labelId: "7ZrpGs" /* 3 days */ },
  { hours: 168, labelId: "3vtzIH" /* 1 week */ },
  { hours: 336, labelId: "O2B4EJ" /* 2 weeks */ },
  { hours: 504, labelId: "B_1Qzd" /* 3 weeks */ },
  { hours: 720, labelId: "voMgY-" /* 1 month */ },
  { hours: 1440, labelId: "HCLj1r" /* 2 months */ },
  { hours: 2160, labelId: "x1VeBD" /* 3 months */ },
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
      <Text as="div" scale="sm" tone="strong">
        {label}
      </Text>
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
