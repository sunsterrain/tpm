import { TextFormattingMenu } from "./TextFormattingMenu.tsx";
import { i18n } from "@lingui/core";

import { BlockTypeOnSelect } from "./BlockTypeOnSelect.tsx";
import { toolbarCollapseClasses } from "./canvasHelpers.ts";
import { ToolbarFormatButton } from "./ToolbarFormatButton.tsx";
import type { ReactNode } from "react";

interface CanvasFormattingActionsProps {
  disabled: boolean;
  blockTypeOptions: { type: string; label: string; symbol: string; preview: string }[];
  blockType: string;
  handleSelect: (blockType: string) => void;
  actionGroups: any[][];
  hiddenActions: any[];
  rewriteActions: { label: string; onClick: () => void }[];
  extraFormatting: ReactNode;
  children: ReactNode;
}

export function CanvasFormattingActions({
  disabled,
  blockTypeOptions,
  blockType,
  handleSelect,
  actionGroups,
  hiddenActions,
  rewriteActions,
  extraFormatting,
  children,
}: CanvasFormattingActionsProps) {
  return (
    <div className="flex items-center min-w-0 gap-1 @[50rem]/editor-toolbar:gap-2">
      <div className="flex items-center min-w-0 flex-1 gap-1 @[50rem]/editor-toolbar:gap-2">
        <TextFormattingMenu
          disabled={disabled}
          symbol={
            blockTypeOptions.find((blockTypeOption) => blockTypeOption.type === blockType)
              ?.symbol || "Aa"
          }
          sections={[
            {
              label: i18n._("Text style"),
              actions: blockTypeOptions.map((blockTypeOption) => ({
                label: blockTypeOption.label,
                symbol: blockTypeOption.symbol,
                active: blockTypeOption.type === blockType,
                onClick: () => handleSelect(blockTypeOption.type),
              })),
            },
            {
              label: i18n._("Text formatting"),
              actions: actionGroups.flatMap((item, index) =>
                hiddenActions.includes(String(index)) ? [] : item,
              ),
            },
            {
              label: i18n._("Rewrite"),
              actions: hiddenActions.includes("rewrite") ? [] : rewriteActions,
            },
          ]}
        />
        <div className="hidden shrink-0 @[50rem]/editor-toolbar:block">
          <BlockTypeOnSelect blockType={blockType} onSelect={handleSelect} disabled={disabled} />
        </div>
        <div
          role="group"
          aria-label={i18n._("Text formatting")}
          className="flex items-center shrink-0"
        >
          {actionGroups.map((item, index) => (
            <div
              data-formatting-group={index}
              className={[
                "hidden items-center",
                toolbarCollapseClasses[index],
                index ? "border-s border-gray-200 ps-1 ms-1 dark:border-gray-500" : "",
              ].join(" ")}
              key={index}
            >
              {item.map(({ label, icon: Icon, active, onClick }) => (
                <ToolbarFormatButton
                  label={label}
                  disabled={disabled}
                  active={active}
                  onClick={onClick}
                  key={label}
                >
                  <Icon className="h-4 w-4" />
                </ToolbarFormatButton>
              ))}
            </div>
          ))}
        </div>
        <div
          data-formatting-group="rewrite"
          className="hidden shrink-0 @[50rem]/editor-toolbar:flex"
        >
          {extraFormatting}
        </div>
      </div>
      <div className="flex items-center ms-auto shrink-0 gap-1 @[50rem]/editor-toolbar:gap-2">
        {children}
      </div>
    </div>
  );
}
