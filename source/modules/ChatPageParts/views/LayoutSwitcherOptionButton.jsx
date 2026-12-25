import { useState } from "react";
import { Row } from "../../components/ui/Row.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";

import { CHAT_LAYOUT_OPTIONS } from "../data/CHAT_LAYOUT_OPTIONS.jsx";
import { LayoutSwitcherOption } from "./LayoutSwitcherOptionButtonElements.jsx";
export function LayoutSwitcherOptionButton({
  onLayoutChange,
  defaultLayout = "list",
  className,
}) {
  const [id, setId] = useState(defaultLayout);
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
            setId(id);
            onLayoutChange?.(id);
          }}
          className={joinClassNames(
            id === item.id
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
