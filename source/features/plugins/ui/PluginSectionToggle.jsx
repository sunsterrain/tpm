import { DisclosureButton } from "@headlessui/react";
import { ChevronDownIcon as ChevronDownOutlineIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

const variants = {
  list: { padding: "pe-1", Icon: ChevronDownIcon, iconSize: "w-3 h-3" },
  menu: { padding: "px-2", Icon: ChevronDownOutlineIcon, iconSize: "w-4 h-4" },
};

/** Header that opens and closes one group of plugins, with the number of plugins in it. */
export function PluginSectionToggle({ "data-element-id": elementId, variant, title, count, open }) {
  const { padding, Icon, iconSize } = variants[variant];
  return (
    <DisclosureButton
      data-element-id={elementId}
      className={joinClassNames(
        "flex w-full items-center justify-between py-2.5 text-start text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300",
        padding,
      )}
    >
      <span>
        {title}
        {" ("}
        {count})
      </span>
      <Icon
        className={joinClassNames(iconSize, "transition-transform", open ? "rotate-180" : "")}
      />
    </DisclosureButton>
  );
}
