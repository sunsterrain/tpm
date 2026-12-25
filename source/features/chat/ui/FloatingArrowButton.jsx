import { Button } from "../../../shared/ui/Button.jsx";

export function FloatingArrowButton(props) {
  return (
    <Button
      variant="floating"
      layout="rowCenter"
      box="10"
      rounded="full"
      transition="all"
      layer="10"
      clickable
      {...props}
    />
  );
}
