import { Transition, MenuItem } from "@headlessui/react";
import { Fragment } from "react";
import {
  ResponseMoreMenu,
  ResponseMenuCard,
  ResponseMoreMenuItem,
} from "./ResponseTimestampMenuElements.jsx";
import { joinClassNames } from "../../../../shared/utils/joinClassNames.js";

export function ResponseMoreMenuItems({ moreMenuItems, close, inlineStartPlace }) {
  return (
    <Transition
      as={Fragment}
      enter="transition ease-out duration-100"
      enterFrom="transform opacity-0 scale-95"
      enterTo="transform opacity-100 scale-100"
      leave="opacity-0"
      beforeLeave={() => {
        document.querySelector("html").style.overflow = "hidden";
      }}
      afterLeave={() => {
        document.querySelector("html").style.overflow = "auto";
      }}
    >
      <ResponseMoreMenu
        data-element-id="response-more-menu"
        anchor={{
          to: "bottom end",
        }}
        className="pb-4 !overflow-visible"
      >
        <ResponseMenuCard>
          {moreMenuItems.map((item) => (
            <MenuItem key={item.id}>
              {({ focus }) => (
                <ResponseMoreMenuItem
                  data-element-id="response-more-menu-item"
                  data-element-key={item.id}
                  onClickCapture={(event) => {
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
                  <item.Icon className={joinClassNames("w-4 h-4")} />
                  <span>{item.label}</span>
                </ResponseMoreMenuItem>
              )}
            </MenuItem>
          ))}
        </ResponseMenuCard>
      </ResponseMoreMenu>
    </Transition>
  );
}
