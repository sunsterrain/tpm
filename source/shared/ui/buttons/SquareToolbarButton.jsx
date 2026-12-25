import { Button } from "../Button.jsx";

export function SquareToolbarButton(props) {
  return (
    <Button
      variant="menu"
      rounded="xl"
      layout="rowCenter"
      transition="colors"
      box="square"
      noShrink
      h="10"
      {...props}
    />
  );
}
