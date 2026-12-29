import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function ExperienceRatingButton(props: ButtonProps) {
  return (
    <Button
      layout="rowCenter"
      box="12"
      rounded="md"
      hoverFill="whitePlain"
      hoverTone="blackPlain"
      className="bg-white/25 duration-300"
      {...props}
    />
  );
}
