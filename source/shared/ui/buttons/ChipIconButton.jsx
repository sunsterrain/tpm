import { Button } from "../Button.jsx";

export function ChipIconButton(props) {
  return (
    <Button
      variant="chip"
      rounded="full"
      transition="all"
      padding="icon"
      {...props}
    />
  );
}
