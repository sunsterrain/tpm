import type { Model } from "../../../shared/types";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";

import { LabeledCheckbox } from "../../../shared/ui/LabeledCheckbox.tsx";

import { chatFilterRowClasses } from "./chatFilterRowClasses.ts";
import { chatFilterSectionHeaderClasses } from "./chatFilterSectionHeaderClasses.ts";
import type { ReactNode } from "react";

interface ChatFilterChecklistProps {
  title: ReactNode;
  items: any[];
  isItemChecked: (model: any) => boolean;
  onToggleItem: (model: Model, isChecked: boolean) => void;
  getItemLabel: (model: any) => any;
  renderItemIcon: (model: any) => ReactNode;
  toggleElementID: string;
  listElementID: string;
  checkboxElementID: string;
}

/** A collapsible, counted list of checkboxes in the chat filter (used for models and for tags). */
export const ChatFilterChecklist = ({
  title,
  items,
  isItemChecked,
  onToggleItem,
  getItemLabel,
  renderItemIcon,
  toggleElementID,
  listElementID,
  checkboxElementID,
}: ChatFilterChecklistProps) => (
  <Disclosure defaultOpen={true}>
    {({ open }) => (
      <>
        <DisclosureButton
          data-element-id={toggleElementID}
          className={chatFilterSectionHeaderClasses}
        >
          <span>
            {title}
            {" ("}
            {items.length})
          </span>
          <ChevronDownIcon
            className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          />
        </DisclosureButton>
        <DisclosurePanel data-element-id={listElementID} role="group">
          {items.map((item) => {
            const isChecked = isItemChecked(item);
            return (
              <LabeledCheckbox
                data-element-id={checkboxElementID}
                data-element-key={item.id}
                checked={isChecked}
                label={
                  <span className="flex items-center gap-1.5 min-w-0">
                    {renderItemIcon(item)}
                    <span className="truncate">{getItemLabel(item)}</span>
                  </span>
                }
                containerClassName={chatFilterRowClasses}
                labelClassName="min-w-0 truncate"
                onChange={() => onToggleItem(item, isChecked)}
                key={item.id}
              />
            );
          })}
        </DisclosurePanel>
      </>
    )}
  </Disclosure>
);
