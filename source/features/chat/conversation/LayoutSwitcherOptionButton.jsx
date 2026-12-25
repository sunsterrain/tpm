import { useState } from "react";
import { Row } from "../../../shared/ui/Row.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { CHAT_LAYOUT_OPTIONS } from "./CHAT_LAYOUT_OPTIONS.js";
import { LayoutSwitcherOption } from "./LayoutSwitcherOption.jsx";

export function LayoutSwitcherOptionButton({
  onLayoutChange,
  defaultLayout = "list",
  className,
}) {
  const [selectedLayoutID, setSelectedLayoutID] = useState(defaultLayout);
  return (
    <Row
      gap="1"
      fitWidth
      transition="colors"
      justifySm="center"
      className={joinClassNames(className)}
      align="none"
    >
      {CHAT_LAYOUT_OPTIONS.map((item) => (
        <LayoutSwitcherOption
          data-element-id="layout-switcher-option-button"
          data-element-key={item.id}
          onClick={() => {
            const id = item.id;
            setSelectedLayoutID(id);
            onLayoutChange?.(id);
          }}
          className={joinClassNames(
            selectedLayoutID === item.id
              ? "bg-slate-900/25 dark:bg-white/25 text-slate-900 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
          )}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </LayoutSwitcherOption>
      ))}
    </Row>
  );
}
