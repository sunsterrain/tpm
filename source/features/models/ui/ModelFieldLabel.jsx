import { formLabelClasses } from "../modelsHelpers.js";

export function ModelFieldLabel({ children }) {
  return <label className={formLabelClasses}>{children}</label>;
}
