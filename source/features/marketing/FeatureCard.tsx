import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import type { ReactNode } from "react";

interface FeatureCardProps {
  title?: ReactNode;
  className: string | undefined;
  contentSectionClassName?: string;
  titleSectionClassName?: string;
  titleClassName?: string;
  description?: string;
  children?: ReactNode;
}

export function FeatureCard({
  title,
  className,
  contentSectionClassName,
  titleSectionClassName,
  titleClassName,
  description,
  children,
}: FeatureCardProps) {
  return (
    <div
      className={`relative overflow-hidden border group bg-white transition-all rounded-[23px] hover:shadow-lg ${joinClassNames("border-slate-300", className) ?? ""}`}
    >
      <div className="flex flex-col relative z-10 h-full bg-white rounded-2xl">
        <div className={`flex-1 ${contentSectionClassName ?? ""}`}>{children}</div>
        <div className={`flex flex-col gap-1 p-4 ${titleSectionClassName ?? ""}`}>
          <div className={`text-start font-medium ${titleClassName || "text-lg sm:text-xl"}`}>
            {title}
          </div>
          <p className="text-start text-sm text-slate-700">{description}</p>
        </div>
      </div>
    </div>
  );
}
