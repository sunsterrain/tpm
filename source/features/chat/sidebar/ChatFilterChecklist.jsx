import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { LabeledCheckbox } from "../../../shared/ui/LabeledCheckbox.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { chatFilterRowClasses } from "./chatFilterRowClasses.ts";
import { chatFilterSectionHeaderClasses } from "./chatFilterSectionHeaderClasses.ts";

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
}) => (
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
            className={joinClassNames("w-3.5 h-3.5 transition-transform", open ? "rotate-180" : "")}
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
