import { useState } from "react";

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
    <div className={`flex gap-1 w-fit transition-colors sm:justify-center ${className ?? ""}`}>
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
    </div>
  );
}
