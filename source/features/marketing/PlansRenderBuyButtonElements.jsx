import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.jsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.jsx";
import { TableCell } from "../../shared/ui/TableCell.jsx";
import { TableHeader } from "../../shared/ui/TableHeader.jsx";

export function PlanIncludedIcon(props) {
  return (
    <CheckCircleFilledIcon
      className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
      {...props}
    />
  );
}

export function PlanExcludedIcon(props) {
  return (
    <CircleLineIcon
      className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto"
      {...props}
    />
  );
}

export function PlansTableSection(props) {
  return (
    <section
      className="text-start bg-white dark:bg-[#09090b] overflow-x-auto sm:overflow-x-visible"
      {...props}
    />
  );
}

export function PlansTable(props) {
  return (
    <table
      className="w-full min-w-[320px] text-start border-separate border-spacing-0"
      {...props}
    />
  );
}

export function PlanHeaderCell(props) {
  return (
    <TableHeader layout="center" px="2" py="3" vertical="top" {...props} />
  );
}

export function PlanFeatureGroupCell(props) {
  return (
    <TableCell
      scale="sm"
      weight="semibold"
      rounded="lg"
      px="3"
      py="2"
      fill="slateMist"
      className="dark:bg-white/20 sm:px-4 sm:py-2.5"
      {...props}
    />
  );
}

export function PlanFeatureCell(props) {
  return <TableCell tone="ink" scale="sm" px="3" py="2.5" {...props} />;
}

export function PlanFeatureTitle({ explained, ...props }) {
  return (
    <span
      className={
        explained
          ? "underline decoration-dotted decoration-slate-400 underline-offset-2 cursor-help"
          : ""
      }
      {...props}
    />
  );
}
