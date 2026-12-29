import { Button, type ButtonProps } from "../../../shared/ui/Button.tsx";

export function ExperienceRatingButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center h-12 w-12 rounded-md hover:bg-white hover:text-black bg-white/25 duration-300"
      {...props}
    />
  );
}
