import { HintBlock } from "./HintBlock.tsx";
import type { ReactNode } from "react";

interface ParameterFieldProps {
  labelClassName: string;
  label: ReactNode;
  action: ReactNode;
  hint: ReactNode;
  children: ReactNode;
}

export function ParameterField({
  labelClassName,
  label,
  action,
  hint,
  children,
}: ParameterFieldProps) {
  return (
    <div>
      <div className={labelClassName}>
        <span>{label}</span>
        {action}
      </div>
      <HintBlock>{hint}</HintBlock>
      {children}
    </div>
  );
}
