import { Row } from "../../shared/ui/Row.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";

export function PlanPrice({
  longPrice,
  ...props
}: Omit<ComponentProps<"div">, "longPrice"> & { longPrice: boolean }) {
  return (
    <div
      className={joinClassNames(
        longPrice ? "text-3xl sm:text-4xl" : "text-4xl",
        "shrink-0 whitespace-nowrap bg-gradient-to-r from-pink-500 to-red-600 bg-clip-text text-center font-extrabold text-transparent dark:from-pink-400 dark:to-red-500",
      )}
      {...props}
    />
  );
}

type PlanFeatureLabelProps = Omit<ComponentProps<typeof Row>, "explained"> & {
  explained: boolean;
};

export function PlanFeatureLabel({ explained, ...props }: PlanFeatureLabelProps) {
  return (
    <Row
      gap="1"
      className={explained ? "underline decoration-dotted decoration-slate-500" : ""}
      {...props}
    />
  );
}
