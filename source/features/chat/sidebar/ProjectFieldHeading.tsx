import type { ReactNode } from "react";

/** Name and explanation above a field of the project settings. */
export const ProjectFieldHeading = ({
  title,
  description,
}: {
  title: ReactNode;
  description: string;
}) => (
  <div className="flex flex-col gap-1 antialiased">
    <p className="text-sm font-semibold leading-6 text-slate-900 dark:text-white">{title}</p>
    <p className="text-slate-600 dark:text-slate-400 text-xs">{description}</p>
  </div>
);
