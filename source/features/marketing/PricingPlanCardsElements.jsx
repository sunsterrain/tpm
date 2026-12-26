import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

export function PlanPrice({ longPrice, ...props }) {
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

export function PlanFeatureLabel({ explained, ...props }) {
  return (
    <Row
      gap="1"
      className={explained ? "underline decoration-dotted decoration-slate-500" : ""}
      {...props}
    />
  );
}
