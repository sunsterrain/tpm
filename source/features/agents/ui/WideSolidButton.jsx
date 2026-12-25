import { Button } from "../../../shared/ui/Button.jsx";

export function WideSolidButton(props) {
  return (
    <Button
      variant="solid"
      rounded="xl"
      weight="semibold"
      layout="inlineCenter"
      gap="2"
      transition="colors"
      scale="sm"
      padding="wide"
      align="center"
      wrap="nowrap"
      outlineOffset
      h="10"
      py="2.5"
      scaleSm="base"
      leading="normal"
      joined="start"
      {...props}
    />
  );
}
