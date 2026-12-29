import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Row } from "../../shared/ui/Row.tsx";
import { ArrowRightBoldIcon } from "../../shared/icons/libraryIcons.ts";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { ComponentProps } from "react";

export function MobileCategoryNavigationFrame(props: ButtonProps) {
  return (
    <Button
      hoverTone="black"
      scale="sm"
      padding="y2"
      wrap="nowrap"
      className="focus:text-black"
      {...props}
    />
  );
}

export function CategoryBackArrow(props: {}) {
  return <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" {...props} />;
}

type CategoryScrollRowProps = Omit<
  ComponentProps<typeof Row>,
  "canScrollStart" | "canScrollEnd"
> & {
  canScrollStart: boolean;
  canScrollEnd: boolean;
};

export function CategoryScrollRow({
  canScrollStart,
  canScrollEnd,
  ...props
}: CategoryScrollRowProps) {
  return (
    <Row
      gap="5"
      overflow="xAuto"
      align="none"
      className={joinClassNames(
        "scrollbar-hide scroll-smooth",
        canScrollStart ? "ps-6" : canScrollEnd ? "pe-6" : "px-0",
      )}
      {...props}
    />
  );
}
