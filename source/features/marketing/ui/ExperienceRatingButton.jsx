import { Button } from "../../../shared/ui/Button.jsx";

export function ExperienceRatingButton(props) {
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
