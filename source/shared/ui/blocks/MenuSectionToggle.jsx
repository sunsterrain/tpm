import { DisclosureButton } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { joinClassNames } from "../../utils/joinClassNames.js";

export function MenuSectionToggle({
  "data-element-id": elementId,
  title,
  count,
  open,
}) {
  return (
    <DisclosureButton
      data-element-id={elementId}
      className="flex w-full items-center justify-between py-2.5 px-2 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
    >
      <span>
        {title}
        {" ("}
        {count})
      </span>
      <ChevronDownIcon
        className={joinClassNames(
          "w-4 h-4 transition-transform",
          open ? "rotate-180" : "",
        )}
      />
    </DisclosureButton>
  );
}
