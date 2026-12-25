import { modelSectionHeadingClasses } from "../modelsHelpers.js";

export function ModelSectionHeading({ children }) {
  return <h4 className={modelSectionHeadingClasses}>{children}</h4>;
}
