import { HintBlock } from "../common/HintBlock.jsx";

export function ParameterField({
  labelClassName,
  label,
  action,
  hint,
  children,
}) {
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
