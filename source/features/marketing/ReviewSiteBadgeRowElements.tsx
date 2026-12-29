import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { ComponentProps } from "react";

type ReviewSiteBadgeProps = Omit<ComponentProps<typeof SplitRow>, "roomy" | "secondRow"> & {
  roomy: boolean;
  secondRow: boolean;
};

export function ReviewSiteBadge({ roomy, secondRow, ...props }: ReviewSiteBadgeProps) {
  return (
    <SplitRow
      aspect="572/506"
      className={joinClassNames(
        roomy ? "w-[145px] @[420px]:w-[160px]" : "w-[120px]",
        secondRow ? (roomy ? "-mt-8 @[650px]:mt-0" : "-mt-6 @[465px]:mt-0") : "",
      )}
      {...props}
    />
  );
}
