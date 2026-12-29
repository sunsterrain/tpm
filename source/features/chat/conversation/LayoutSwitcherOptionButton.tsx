import { useState } from "react";
import { Row } from "../../../shared/ui/Row.tsx";
import { CHAT_LAYOUT_OPTIONS } from "./CHAT_LAYOUT_OPTIONS.ts";
import { LayoutSwitcherOption } from "./LayoutSwitcherOption.tsx";

interface LayoutSwitcherOptionButtonProps {
  onLayoutChange: (nextStateOrUpdater: string) => void;
  defaultLayout?: string;
  className: string;
}

export function LayoutSwitcherOptionButton({
  onLayoutChange,
  defaultLayout = "list",
  className,
}: LayoutSwitcherOptionButtonProps) {
  const [selectedLayoutID, setSelectedLayoutID] = useState(defaultLayout);
  return (
    <Row gap="1" fitWidth transition="colors" justifySm="center" className={className} align="none">
      {CHAT_LAYOUT_OPTIONS.map((item) => (
        <LayoutSwitcherOption
          data-element-id="layout-switcher-option-button"
          data-element-key={item.id}
          onClick={() => {
            const id = item.id;
            setSelectedLayoutID(id);
            onLayoutChange?.(id);
          }}
          selected={selectedLayoutID === item.id}
          key={item.id}
        >
          <item.icon className="h-4 w-4 shrink-0" />
        </LayoutSwitcherOption>
      ))}
    </Row>
  );
}
