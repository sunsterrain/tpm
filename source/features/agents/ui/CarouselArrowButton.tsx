import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function CarouselArrowButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "bg-gray-100 dark:bg-gray-700 top-1/2 -translate-y-1/2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-all p-1.5 aspect-square absolute z-10",
        props.className,
      )}
    />
  );
}
