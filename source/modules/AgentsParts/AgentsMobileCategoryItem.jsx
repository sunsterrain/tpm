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

import { CarouselArrowButton } from "../components/buttons/CarouselArrowButton.jsx";
import {
  AgentsMobileCategoryItemFrame,
  CategoryBackArrow,
} from "./AgentsMobileCategoryItemElements.jsx";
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
          <AgentsMobileCategoryItemFrame
            data-element-id="agents-mobile-category-item"
            data-element-key={item.id}
            tone={selectedCategory === item.id ? "black" : "grayMuted"}
            weight={selectedCategory === item.id ? "medium" : undefined}
            onClick={() => onClick(item.id)}
            key={index}
          >
            {item.title}
          </AgentsMobileCategoryItemFrame>
        ))}
      </Row>
      {canScrollStart && (
        <CarouselArrowButton
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._({
            id: "K3F3RN" /* Click to scroll left */,
          })}
          onClick={() => scrollByDirection("left")}
          className="-start-0.5 transform"
        >
          <CategoryBackArrow />
        </CarouselArrowButton>
      )}
      {canScrollEnd && (
        <CarouselArrowButton
          data-element-id="agents-mobile-category-scroll-right-button"
          aria-label={i18n._({
            id: "QoDvq2" /* Click to scroll right */,
          })}
          onClick={() => scrollByDirection("right")}
          className="-end-0.5 transform"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </CarouselArrowButton>
      )}
    </Stack>
  );
}
