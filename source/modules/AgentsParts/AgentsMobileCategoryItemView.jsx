import * as React from "react";
import "../Agents.jsx";
import { ArrowRightIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { i18n } from "@lingui/core";
export function AgentsMobileCategoryItemView({
  items,
  onClick,
  selectedCategory,
}) {
  let [i, a] = React.useState(false),
    [n, d] = React.useState(true),
    divRef = React.useRef(null),
    c = () => {
      let e = divRef.current;
      if (e) {
        let t = getAbsoluteScrollLeft(e),
          s = e.scrollWidth - e.clientWidth;
        a(t > 0);
        d(t < s - 1);
      }
    };
  React.useEffect(() => {
    let e = divRef.current;
    if (e) {
      e.addEventListener("scroll", c);
      window.addEventListener("resize", c);
      c();
    }
    return () => {
      if (e) {
        e.removeEventListener("scroll", c);
        window.removeEventListener("resize", c);
      }
    };
  }, []);
  let u = (e) => {
    let t = divRef.current;
    t &&
      t.scrollBy({
        left: RightToLeftLayoutUtilities("left" === e ? -200 : 200),
        behavior: "smooth",
      });
  };
  return (
    <div className="relative w-full max-w-screen-xl">
      <div
        ref={divRef}
        className={joinClassNames(
          i ? "ps-6" : n ? "pe-6" : "px-0",
          "flex overflow-x-auto scrollbar-hide scroll-smooth gap-5",
        )}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {items.map((e, i) => (
          <button
            data-element-id="agents-mobile-category-item"
            data-element-key={e.id}
            className={joinClassNames(
              selectedCategory === e.id
                ? "font-medium text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400",
              "whitespace-nowrap text-sm py-2 hover:text-black focus:text-black dark:hover:text-white",
            )}
            onClick={() => onClick(e.id)}
            key={i}
          >
            {e.title}
          </button>
        ))}
      </div>
      {i && (
        <button
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._({
            id: "K3F3RN",
          })}
          onClick={() => u("left")}
          className="z-10 absolute -start-0.5 top-1/2 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all rounded-full p-1.5 aspect-square"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" />
        </button>
      )}
      {n && (
        <button
          data-element-id="agents-mobile-category-scroll-right-button"
          aria-label={i18n._({
            id: "QoDvq2",
          })}
          onClick={() => u("right")}
          className="z-10 absolute -end-0.5 top-1/2 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all rounded-full p-1.5 aspect-square"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </button>
      )}
    </div>
  );
}
