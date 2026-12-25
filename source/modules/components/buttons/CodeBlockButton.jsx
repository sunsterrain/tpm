import { Button } from "../ui/Button.jsx";

export function CodeBlockButton(props) {
  return (
    <Button
      rounded="md"
      layout="inlineRow"
      gap="1.5"
      scale="xs"
      padding="slim"
      position="relative"
      insetRing
      {...props}
    />
  );
}
