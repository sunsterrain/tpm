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
import { Button } from "../components/ui/Button.jsx";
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
          <Button
            data-element-id="agents-mobile-category-item"
            data-element-key={item.id}
            hoverTone="black"
            scale="sm"
            padding="y2"
            wrap="nowrap"
            tone={selectedCategory === item.id ? "black" : "grayMuted"}
            weight={selectedCategory === item.id ? "medium" : undefined}
            className="focus:text-black"
            onClick={() => onClick(item.id)}
            key={index}
          >
            {item.title}
          </Button>
        ))}
      </Row>
      {canScrollStart && (
        <Button
          data-element-id="agents-mobile-category-scroll-left-button"
          aria-label={i18n._({
            id: "K3F3RN" /* Click to scroll left */,
          })}
          onClick={() => scrollByDirection("left")}
          fill="grayDim"
          insetTo="middle"
          hoverFill="grayStrong"
          rounded="full"
          transition="all"
          padding="iconLg"
          box="square"
          position="absolute"
          layer="10"
          className="-start-0.5 transform"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" />
        </Button>
      )}
      {canScrollEnd && (
        <Button
          data-element-id="agents-mobile-category-scroll-right-button"
          aria-label={i18n._({
            id: "QoDvq2" /* Click to scroll right */,
          })}
          onClick={() => scrollByDirection("right")}
          fill="grayDim"
          insetTo="middle"
          hoverFill="grayStrong"
          rounded="full"
          transition="all"
          padding="iconLg"
          box="square"
          position="absolute"
          layer="10"
          className="-end-0.5 transform"
        >
          <ArrowRightIcon className="h-4 w-4 shrink-0 rtl:-scale-x-100" />
        </Button>
      )}
    </Stack>
  );
}
