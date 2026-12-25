import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function BuyLicenseGlowImage(props) {
  return (
    <img
      className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
      {...props}
    />
  );
}

export function BuyLicenseLogo(props) {
  return (
    <Text
      box="8"
      rounded="lg"
      position="relative"
      layer="10"
      overflowHidden
      {...props}
    />
  );
}

export function BuyLicenseFigure(props) {
  return <Stack w="2/3" squareAspect overflow="hidden" mx="auto" {...props} />;
}
