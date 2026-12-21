import * as React from "react";
import "../Agents.jsx";
import { ArrowRightIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { i18n } from "@lingui/core";
import { AgentsMobileCategoryScrollLeftButton } from "../components/buttons/AgentsMobileCategoryScrollLeftButton.jsx";
import { AgentsMobileCategoryScrollRightButton } from "../components/buttons/AgentsMobileCategoryScrollRightButton.jsx";
export function AgentsMobileCategoryItemView({
  items,
  onClick,
  selectedCategory,
}) {
  let [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(true),
    divRef = React.useRef(null),
    callback = () => {
      let current = divRef.current;
      if (current) {
        let absoluteScrollLeft = getAbsoluteScrollLeft(current),
          amount = current.scrollWidth - current.clientWidth;
        setFlag(absoluteScrollLeft > 0);
        setFlag2(absoluteScrollLeft < amount - 1);
      }
    };
  React.useEffect(() => {
    let current = divRef.current;
    if (current) {
      current.addEventListener("scroll", callback);
      window.addEventListener("resize", callback);
      callback();
    }
    return () => {
      if (current) {
        current.removeEventListener("scroll", callback);
        window.removeEventListener("resize", callback);
      }
    };
  }, []);
  let callback2 = (value) => {
    let current = divRef.current;
    current &&
      current.scrollBy({
        left: RightToLeftLayoutUtilities("left" === value ? -200 : 200),
        behavior: "smooth",
      });
  };
  return (
    <div className="relative w-full max-w-screen-xl">
      <div
        ref={divRef}
        className={joinClassNames(
          flag ? "ps-6" : flag2 ? "pe-6" : "px-0",
          "flex overflow-x-auto scrollbar-hide scroll-smooth gap-5",
        )}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {items.map((item, index) => (
          <button
            data-element-id="agents-mobile-category-item"
            data-element-key={item.id}
            className={joinClassNames(
              selectedCategory === item.id
                ? "font-medium text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400",
              "whitespace-nowrap text-sm py-2 hover:text-black focus:text-black dark:hover:text-white",
            )}
            onClick={() => onClick(item.id)}
            key={index}
          >
            {item.title}
          </button>
        ))}
      </div>
      {flag && (
        <AgentsMobileCategoryScrollLeftButton
          aria-label={i18n._({
            id: "K3F3RN",
          })}
          onClick={() => callback2("left")}
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" />
        </AgentsMobileCategoryScrollLeftButton>
      )}
      {flag2 && (
        <AgentsMobileCategoryScrollRightButton
          aria-label={i18n._({
            id: "QoDvq2",
          })}
          onClick={() => callback2("right")}
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </AgentsMobileCategoryScrollRightButton>
      )}
    </div>
  );
}
