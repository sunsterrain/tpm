import { Button } from "../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";

export function CarouselArrowButton(props: ButtonProps) {
  return (
    <Button
      fill="grayDim"
      insetTo="middle"
      hoverFill="grayStrong"
      rounded="full"
      transition="all"
      padding="iconLg"
      box="square"
      position="absolute"
      layer="10"
      {...props}
    />
  );
}
