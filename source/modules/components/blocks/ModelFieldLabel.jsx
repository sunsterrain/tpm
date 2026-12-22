// The label of a field in the custom model form.
import { formLabelClasses } from "../../Models.jsx";
export function ModelFieldLabel({ children }) {
  return <label className={formLabelClasses}>{children}</label>;
}
