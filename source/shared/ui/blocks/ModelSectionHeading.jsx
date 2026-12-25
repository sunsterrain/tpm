import { modelSectionHeadingClasses } from "../../../features/models/modelsHelpers.js";

export function ModelSectionHeading({ children }) {
  return <h4 className={modelSectionHeadingClasses}>{children}</h4>;
}
