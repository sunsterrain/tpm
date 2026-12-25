import { ArrowRightBoldIcon } from "../../shared/icons/ArrowRightBoldIcon.jsx";
import { Button } from "../../shared/ui/Button.jsx";

export function MobileCategoryNavigationFrame(props) {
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

export function CategoryBackArrow(props) {
  return <ArrowRightBoldIcon className="h-4 w-4 shrink-0 rotate-180 rtl:-scale-x-100" {...props} />;
}
