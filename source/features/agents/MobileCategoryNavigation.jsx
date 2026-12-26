import { useEffect, useRef, useState } from "react";
import { ArrowRightBoldIcon } from "../../shared/icons/libraryIcons.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../../i18n/RightToLeftLayoutUtilities.js";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { CarouselArrowButton } from "./ui/CarouselArrowButton.jsx";
import {
  MobileCategoryNavigationFrame,
  CategoryBackArrow,
} from "./MobileCategoryNavigationElements.jsx";

export function MobileCategoryNavigation({ items, onClick, selectedCategory }) {
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(true);
  const divRef = useRef(null);
  const updateScrollState = () => {
    const scroller = divRef.current;
    if (scroller) {
      const absoluteScrollLeft = getAbsoluteScrollLeft(scroller);
      const maxScrollLeft = scroller.scrollWidth - scroller.clientWidth;
      setCanScrollStart(absoluteScrollLeft > 0);
      setCanScrollEnd(absoluteScrollLeft < maxScrollLeft - 1);
    }
  };
  useEffect(() => {
    const scroller = divRef.current;
    if (scroller) {
      scroller.addEventListener("scroll", updateScrollState);
      window.addEventListener("resize", updateScrollState);
      updateScrollState();
    }
    return () => {
      if (scroller) {
        scroller.removeEventListener("scroll", updateScrollState);
        window.removeEventListener("resize", updateScrollState);
      }
    };
  }, []);
  const scrollByDirection = (direction) => {
    const scroller = divRef.current;
    if (scroller) {
      scroller.scrollBy({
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
          <MobileCategoryNavigationFrame
            data-element-id="agents-mobile-category-item"
            data-element-key={item.id}
            tone={selectedCategory === item.id ? "black" : "grayMuted"}
            weight={selectedCategory === item.id ? "medium" : undefined}
            onClick={() => onClick(item.id)}
            key={index}
          >
            {item.title}
          </MobileCategoryNavigationFrame>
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
          <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </CarouselArrowButton>
      )}
    </Stack>
  );
}
