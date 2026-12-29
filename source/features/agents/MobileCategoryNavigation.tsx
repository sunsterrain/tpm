import { type ComponentProps, useEffect, useRef, useState } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Button } from "../../shared/ui/Button.tsx";

import { ArrowRightBoldIcon } from "../../shared/icons/libraryIcons.ts";
import {
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
} from "../../i18n/RightToLeftLayoutUtilities.ts";
import { i18n } from "@lingui/core";

import { CarouselArrowButton } from "./ui/CarouselArrowButton.tsx";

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
  const divRef = useRef<HTMLDivElement | null>(null);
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
    <div className="relative w-full max-w-screen-xl">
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
          <Button
            className={`hover:text-black dark:hover:text-white text-sm py-2 whitespace-nowrap focus:text-black ${selectedCategory === item.id ? "text-black dark:text-white" : "text-gray-500 dark:text-gray-400"} ${selectedCategory === item.id ? "font-medium" : ""}`}
            data-element-id="agents-mobile-category-item"
            data-element-key={item.id}
            onClick={() => onClick(item.id)}
            key={index}
          >
            {item.title}
          </Button>
        ))}
      </CategoryScrollRow>
      {canScrollStart && (
        <CarouselArrowButton
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._("Click to scroll left")}
          onClick={() => scrollByDirection("left")}
          className="-start-0.5 transform"
        >
          <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" />
        </CarouselArrowButton>
      )}
      {canScrollEnd && (
        <CarouselArrowButton
          data-element-id="agents-mobile-category-scroll-right-button"
          aria-label={i18n._("Click to scroll right")}
          onClick={() => scrollByDirection("right")}
          className="-end-0.5 transform"
        >
          <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </CarouselArrowButton>
      )}
    </div>
  );
}

type CategoryScrollRowProps = Omit<ComponentProps<"div">, "canScrollStart" | "canScrollEnd"> & {
  canScrollStart: boolean;
  canScrollEnd: boolean;
};

function CategoryScrollRow({ canScrollStart, canScrollEnd, ...props }: CategoryScrollRowProps) {
  return (
    <div
      className={`flex gap-5 overflow-x-auto ${joinClassNames(
        "scrollbar-hide scroll-smooth",
        canScrollStart ? "ps-6" : canScrollEnd ? "pe-6" : "px-0",
      )}`}
      {...props}
    />
  );
}
