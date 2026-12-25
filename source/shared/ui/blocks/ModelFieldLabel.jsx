import { formLabelClasses } from "../../../features/models/modelsHelpers.js";

export function ModelFieldLabel({ children }) {
  return <label className={formLabelClasses}>{children}</label>;
}
