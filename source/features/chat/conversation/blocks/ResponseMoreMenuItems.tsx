import { Transition, MenuItem } from "@headlessui/react";
import { Fragment } from "react";
import {
  ResponseMoreMenu,
  ResponseMenuCard,
  ResponseMoreMenuItem,
} from "./ResponseTimestampMenuElements.tsx";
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
      <ResponseMoreMenu
        data-element-id="response-more-menu"
        anchor={{
          to: "bottom end",
        }}
        pb="4"
        className="!overflow-visible"
      >
        <ResponseMenuCard>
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
                  minWidth="90px"
                  className={joinClassNames(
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
        </ResponseMenuCard>
      </ResponseMoreMenu>
    </Transition>
  );
}
