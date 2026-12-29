import { PencilSparkleIcon } from "../../shared/icons/PencilSparkleIcon.tsx";
import type { ComponentProps } from "react";

export function PromptEditIcon(props: ComponentProps<typeof PencilSparkleIcon>) {
  return <PencilSparkleIcon className="w-5 h-5 md:w-4 md:h-4 shrink-0" {...props} />;
}
