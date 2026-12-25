import { Button } from "../Button.jsx";

export function CompactMenuButton(props) {
  return (
    <Button
      rounded="md"
      layout="row"
      fullWidth
      scale="sm"
      padding="slim"
      group
      {...props}
    />
  );
}
