import { modelSectionHeadingClasses } from "../modelsHelpers.ts";

export function ModelSectionHeading({ children }) {
  return <h4 className={modelSectionHeadingClasses}>{children}</h4>;
}
