import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { DisclosureButton } from "@headlessui/react";
import { joinClassNames } from "../../utils/joinClassNames.js";

export function ListSectionToggle({
  "data-element-id": elementId,
  title,
  count,
  open,
}) {
  return (
    <DisclosureButton
      data-element-id={elementId}
      className="flex w-full items-center justify-between py-2.5 pe-1 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
    >
      <span>
        {title}
        {" ("}
        {count})
      </span>
      <ChevronDownIcon
        className={joinClassNames(
          "w-3 h-3 transition-transform",
          open ? "rotate-180" : "",
        )}
      />
    </DisclosureButton>
  );
}
