import { Button } from "../../../shared/ui/Button.jsx";

export function ShowMoreChatsButton(props) {
  return (
    <Button
      rounded="lg"
      layout="rowCenter"
      fullWidth
      transition="colors"
      scale="xs"
      padding="y2"
      ms="2"
      {...props}
    />
  );
}
