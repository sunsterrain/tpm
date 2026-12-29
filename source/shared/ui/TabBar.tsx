import { joinClassNames } from "../utils/joinClassNames.ts";

import { TabCornerDot } from "./text/TabCornerDot.tsx";
import { UnderlinedTabButton } from "./buttons/UnderlinedTabButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface TabBarProps {
  tabList: any[];
  selectedTab: any;
  setSelectedTab: Dispatch<SetStateAction<{ id: string; label: string }>>;
  disabled?: boolean;
  className?: string;
  theme?: "blue";
  inline?: boolean;
  "data-element-id": string;
  indicatorClassname?: string;
}

export function TabBar({
  tabList,
  selectedTab,
  setSelectedTab,
  disabled,
  className,
  theme = "blue",
  inline = false,
  "data-element-id": elementID,
}: TabBarProps) {
  return (
    <ul
      role="tablist"
      data-element-id={elementID}
      className={`flex gap-2 overflow-auto antialiased custom-scrollbar ${joinClassNames(
        inline ? "shrink-0" : "w-full border-b border-slate-200 dark:border-white/20",
        className,
      )}`}
    >
      {tabList.map((tab) => (
        <li className="flex justify-end" key={tab.id}>
          <UnderlinedTabButton
            type="button"
            data-element-id="tab-bar-tab"
            data-element-key={tab.id}
            className="relative py-4 border-b-2"
            selected={selectedTab?.id === tab.id}
            theme={theme}
            onClick={() => setSelectedTab(tab)}
            disabled={disabled}
          >
            <span className="text-sm font-semibold whitespace-nowrap">{tab.label}</span>
            {tab.hasIndicator ? (
              tab.indicatorStatus === "error" ? (
                <TabCornerDot className="bg-red-500">
                  <span className="rounded-full absolute bg-red-500 inset-0 animate-ping" />
                </TabCornerDot>
              ) : (
                <TabCornerDot className="bg-green-500" />
              )
            ) : null}
          </UnderlinedTabButton>
        </li>
      ))}
    </ul>
  );
}
