import type { ReactNode, RefObject } from "react";

import { SpacedDisclosure } from "../../../shared/ui/common/SpacedDisclosure.tsx";
import { ChevronRightThinIcon } from "../../../shared/icons/libraryIcons.ts";
import { CollapsibleSectionSummary } from "../ui/CollapsibleSectionSummary.tsx";

interface AgentEditorSectionProps {
  sectionCode: string;
  title: ReactNode;
  /** The field that gets the cursor when the section is opened. */
  autoFocusedRef?: RefObject<HTMLElement | null>;
  isRequiredSection?: boolean;
  isOpenByDefault?: boolean;
  /** Shown after the title, usually a badge that sums up the section. */
  indicator?: ReactNode;
  children: ReactNode;
}

/** One section of the agent editor that opens and closes. */
export function AgentEditorSection({
  sectionCode,
  title,
  autoFocusedRef,
  isRequiredSection = false,
  isOpenByDefault = false,
  indicator = null,
  children,
}: AgentEditorSectionProps) {
  return (
    <SpacedDisclosure
      data-element-id="agents-editor-section-item"
      data-element-key={sectionCode}
      open={isOpenByDefault}
    >
      <CollapsibleSectionSummary
        data-element-id="agents-editor-section-button"
        onClick={() => setTimeout(() => autoFocusedRef?.current?.focus(), 10)}
        className="text-base"
      >
        <ChevronRightThinIcon className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90" />
        {title}
        {isRequiredSection ? <span className="text-red-500 text-sm">*</span> : null}
        {indicator}
      </CollapsibleSectionSummary>
      <div className="ps-7 pe-2">
        <div className="flex flex-col pb-5 gap-5">{children}</div>
      </div>
    </SpacedDisclosure>
  );
}
