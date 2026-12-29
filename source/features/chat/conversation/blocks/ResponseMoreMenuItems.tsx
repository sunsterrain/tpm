import { Button } from "../../../../shared/ui/Button.tsx";
import { MenuPanel } from "../../../../shared/ui/MenuPanel.tsx";

import { Transition, MenuItem } from "@headlessui/react";
import { Fragment } from "react";

import { joinClassNames } from "../../../../shared/utils/joinClassNames.ts";

interface ResponseMoreMenuItemsProps {
  moreMenuItems: (Record<string, any> | null)[];
  close: () => void;
  inlineStartPlace: string;
}

export function ResponseMoreMenuItems({
  moreMenuItems,
  close,
  inlineStartPlace,
}: ResponseMoreMenuItemsProps) {
  return (
    <Transition
      as={Fragment}
      enter="transition ease-out duration-100"
      enterFrom="transform opacity-0 scale-95"
      enterTo="transform opacity-100 scale-100"
      leave="opacity-0"
      beforeLeave={() => {
        document.querySelector("html")!.style.overflow = "hidden";
      }}
      afterLeave={() => {
        document.querySelector("html")!.style.overflow = "auto";
      }}
    >
      <MenuPanel
        className="absolute mt-2 z-50 focus:outline-none pb-4 !overflow-visible"
        data-element-id="response-more-menu"
        anchor={{
          to: "bottom end",
        }}
      >
        <div className="bg-white dark:bg-[--main-dark-popup-color] rounded-xl px-2 py-2 shadow-md ring-1 ring-black/5 dark:ring-white/[15%]">
          {moreMenuItems.map((item: any) => (
            <MenuItem key={item.id}>
              {({ focus }) => (
                <ResponseMoreMenuItem
                  icon={<item.Icon className="w-4 h-4" />}
                  data-element-id="response-more-menu-item"
                  data-element-key={item.id}
                  onClickCapture={(event: any) => {
                    item.onClick(event);
                    if (item.closeOnClick) {
                      close();
                    }
                  }}
                  data-tooltip-id={item.tooltip ? "global" : undefined}
                  data-tooltip-content={item.tooltip}
                  data-tooltip-place={inlineStartPlace}
                  className={joinClassNames(
                    "min-w-[90px]",
                    focus
                      ? "bg-slate-900/20 dark:bg-white/20"
                      : "text-slate-900 dark:text-white active:bg-slate-900/25 dark:active:bg-white/25",
                    item.className,
                  )}
                >
                  {item.label}
                </ResponseMoreMenuItem>
              )}
            </MenuItem>
          ))}
        </div>
      </MenuPanel>
    </Transition>
  );
}

function ResponseMoreMenuItem(props: any) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded-lg flex items-center w-full text-sm px-2 py-2 whitespace-nowrap shrink-0 antialiased group space-x-2",
        props.className,
      )}
    />
  );
}
