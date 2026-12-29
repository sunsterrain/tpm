import type { Model } from "../../../shared/types";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { LabeledCheckbox } from "../../../shared/ui/LabeledCheckbox.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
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
          <ChevronDownIcon size="3.5" transition="transform" turn={open ? "180" : undefined} />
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
                  <InlineRow gap="1.5" minZero>
                    {renderItemIcon(item)}
                    <Text truncate>{getItemLabel(item)}</Text>
                  </InlineRow>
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
