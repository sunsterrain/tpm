import { Button } from "../../../shared/ui/Button.jsx";

export function CarouselArrowButton(props) {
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
