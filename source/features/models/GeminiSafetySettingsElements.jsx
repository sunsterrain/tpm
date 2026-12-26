import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.jsx";

export function SafetyThresholdLabel({ first, last, ...props }) {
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
