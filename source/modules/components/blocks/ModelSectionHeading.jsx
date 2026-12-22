// A section heading in the custom model form.
import { modelSectionHeadingClasses } from "../../Models.jsx";
export function ModelSectionHeading({ children }) {
  return <h4 className={modelSectionHeadingClasses}>{children}</h4>;
}
