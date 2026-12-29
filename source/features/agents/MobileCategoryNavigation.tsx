import { CategoryScrollRow } from "./MobileCategoryNavigationElements.tsx";
import { useEffect, useRef, useState } from "react";
import { ArrowRightBoldIcon } from "../../shared/icons/libraryIcons.ts";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../../i18n/RightToLeftLayoutUtilities.ts";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CarouselArrowButton } from "./ui/CarouselArrowButton.tsx";
import {
  MobileCategoryNavigationFrame,
  CategoryBackArrow,
} from "./MobileCategoryNavigationElements.tsx";

interface MobileCategoryNavigationProps {
  items: any[];
  onClick: (selectedCategory: string) => void;
  selectedCategory: string;
}

export function MobileCategoryNavigation({
  items,
  onClick,
  selectedCategory,
}: MobileCategoryNavigationProps) {
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(true);
  const divRef = useRef<HTMLElement | null>(null);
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
  const scrollByDirection = (direction: "left" | "right") => {
    const scroller = divRef.current;
    if (scroller) {
      scroller.scrollBy({
        left: RightToLeftLayoutUtilities(direction === "left" ? -200 : 200),
        behavior: "smooth",
      });
    }
  };
  return (
    <Stack position="relative" fullWidth maxWidth="screen-xl">
      <CategoryScrollRow
        ref={divRef}
        canScrollStart={canScrollStart}
        canScrollEnd={canScrollEnd}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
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
      </CategoryScrollRow>
      {canScrollStart && (
        <CarouselArrowButton
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._({
            id: "K3F3RN" /* Click to scroll left */,
          })}
          onClick={() => scrollByDirection("left")}
          start="-0.5"
          className="transform"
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
          end="-0.5"
          className="transform"
        >
          <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </CarouselArrowButton>
      )}
    </Stack>
  );
}
