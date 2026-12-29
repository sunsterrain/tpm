import { Row } from "../../shared/ui/Row.tsx";
import { TextStyleRow, FormattingToolbarEnd } from "./CanvasFormattingToolbarElements.tsx";
import { TextFormattingMenu } from "./TextFormattingMenu.tsx";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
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
    <Row minZero gap="1" className="@[50rem]/editor-toolbar:gap-2">
      <TextStyleRow>
        <TextFormattingMenu
          disabled={disabled}
          symbol={
            blockTypeOptions.find((blockTypeOption) => blockTypeOption.type === blockType)
              ?.symbol || "Aa"
          }
          sections={[
            {
              label: i18n._({
                id: "_fn1Fe" /* Text style */,
              }),
              actions: blockTypeOptions.map((blockTypeOption) => ({
                label: blockTypeOption.label,
                symbol: blockTypeOption.symbol,
                active: blockTypeOption.type === blockType,
                onClick: () => handleSelect(blockTypeOption.type),
              })),
            },
            {
              label: i18n._({
                id: "maNyuq" /* Text formatting */,
              }),
              actions: actionGroups.flatMap((item, index) =>
                hiddenActions.includes(String(index)) ? [] : item,
              ),
            },
            {
              label: i18n._({
                id: "HLaotW" /* Rewrite */,
              }),
              actions: hiddenActions.includes("rewrite") ? [] : rewriteActions,
            },
          ]}
        />
        <Stack hidden noShrink className="@[50rem]/editor-toolbar:block">
          <BlockTypeOnSelect blockType={blockType} onSelect={handleSelect} disabled={disabled} />
        </Stack>
        <Row
          role="group"
          aria-label={i18n._({
            id: "maNyuq" /* Text formatting */,
          })}
          noShrink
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
        </Row>
        <Stack
          data-formatting-group="rewrite"
          hidden
          noShrink
          className="@[50rem]/editor-toolbar:flex"
        >
          {extraFormatting}
        </Stack>
      </TextStyleRow>
      <FormattingToolbarEnd>{children}</FormattingToolbarEnd>
    </Row>
  );
}
