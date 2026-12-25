import { useEffect, useRef, useState } from "react";
import "../Agents.jsx";
import { ArrowRightIcon } from "../agents/DynamicContextEndpointEditor.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../i18n/RightToLeftLayoutUtilities.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
export function AgentsMobileCategoryItem({ items, onClick, selectedCategory }) {
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(true);
  const divRef = useRef(null);
  const handleEvent = () => {
    const current = divRef.current;
    if (current) {
      const absoluteScrollLeft = getAbsoluteScrollLeft(current);
      const amount = current.scrollWidth - current.clientWidth;
      setCanScrollStart(absoluteScrollLeft > 0);
      setCanScrollEnd(absoluteScrollLeft < amount - 1);
    }
  };
  useEffect(() => {
    const current = divRef.current;
    if (current) {
      current.addEventListener("scroll", handleEvent);
      window.addEventListener("resize", handleEvent);
      handleEvent();
    }
    return () => {
      if (current) {
        current.removeEventListener("scroll", handleEvent);
        window.removeEventListener("resize", handleEvent);
      }
    };
  }, []);
  const scrollByDirection = (direction) => {
    const current = divRef.current;
    if (current) {
      current.scrollBy({
        left: RightToLeftLayoutUtilities(direction === "left" ? -200 : 200),
        behavior: "smooth",
      });
    }
  };
  return (
    <Stack position="relative" fullWidth className="max-w-screen-xl">
      <Row
        ref={divRef}
        gap="5"
        overflow="xAuto"
        className={joinClassNames(
          "scrollbar-hide scroll-smooth",
          canScrollStart ? "ps-6" : canScrollEnd ? "pe-6" : "px-0",
        )}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
        align="none"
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
      </Row>
      {canScrollStart && (
        <button
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._({
            id: "K3F3RN" /* Click to scroll left */,
          })}
          onClick={() => scrollByDirection("left")}
          className="z-10 absolute -start-0.5 top-1/2 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all rounded-full p-1.5 aspect-square"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" />
        </button>
      )}
      {canScrollEnd && (
        <button
          data-element-id="agents-mobile-category-scroll-right-button"
          aria-label={i18n._({
            id: "QoDvq2" /* Click to scroll right */,
          })}
          onClick={() => scrollByDirection("right")}
          className="z-10 absolute -end-0.5 top-1/2 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all rounded-full p-1.5 aspect-square"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </button>
      )}
    </Stack>
  );
}
