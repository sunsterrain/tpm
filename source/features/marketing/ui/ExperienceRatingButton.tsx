import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

export function ExperienceRatingButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={joinClassNames(
        "flex items-center justify-center h-12 w-12 rounded-md hover:bg-white hover:text-black bg-white/25 duration-300",
        className,
      )}
      {...props}
    />
  );
}
