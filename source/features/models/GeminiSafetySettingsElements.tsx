import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

type SafetyThresholdLabelProps = Omit<StackProps, "first" | "last"> & {
  first: boolean;
  last: boolean;
};

export function SafetyThresholdLabel({ first, last, ...props }: SafetyThresholdLabelProps) {
  return (
    <Stack
      minZero
      textAlign="center"
      spanCols="2"
      className={joinClassNames(
        first && "!text-start !col-span-1",
        last && "!text-end !col-span-1",
      )}
      {...props}
    />
  );
}
