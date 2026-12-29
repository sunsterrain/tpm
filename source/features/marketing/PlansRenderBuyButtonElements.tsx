import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { CircleLineIcon } from "../../shared/icons/CircleLineIcon.tsx";
import { TableCell } from "../../shared/ui/TableCell.tsx";
import { TableHeader } from "../../shared/ui/TableHeader.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function PlanIncludedIcon(props: ComponentProps<typeof CheckCircleFilledIcon>) {
  return (
    <CheckCircleFilledIcon
      className="w-5 h-5 text-blue-600 dark:text-blue-500 mx-auto"
      {...props}
    />
  );
}

export function PlanExcludedIcon(props: ComponentProps<typeof CircleLineIcon>) {
  return (
    <CircleLineIcon className="w-5 h-5 text-slate-300 dark:text-slate-500 mx-auto" {...props} />
  );
}

export function PlansTableSection(props: ComponentProps<"section">) {
  return (
    <section
      className="text-start bg-white dark:bg-[#09090b] overflow-x-auto sm:overflow-x-visible"
      {...props}
    />
  );
}

export function PlansTable(props: ComponentProps<"table">) {
  return (
    <table
      className="w-full min-w-[320px] text-start border-separate border-spacing-0"
      {...props}
    />
  );
}

export function PlanHeaderCell(props: TextProps) {
  return <TableHeader layout="center" px="2" py="3" vertical="top" {...props} />;
}

export function PlanFeatureGroupCell(props: TextProps) {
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

export function PlanFeatureCell(props: TextProps) {
  return <TableCell tone="ink" scale="sm" px="3" py="2.5" {...props} />;
}

type PlanFeatureTitleProps = Omit<ComponentProps<"span">, "explained"> & {
  explained: { id: string } | undefined;
};

export function PlanFeatureTitle({ explained, ...props }: PlanFeatureTitleProps) {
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
