import { formLabelClasses } from "../modelsHelpers.ts";

export function ModelFieldLabel({ children }) {
  return <label className={formLabelClasses}>{children}</label>;
}
