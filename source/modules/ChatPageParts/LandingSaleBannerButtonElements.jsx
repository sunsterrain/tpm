import { Box } from "../components/ui/Box.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Text } from "../components/ui/Text.jsx";

export function SaleBannerGlow(props) {
  return (
    <Box
      fullWidth
      position="absolute"
      clickThrough
      opacity="none"
      insetTo="top"
      className="h-[1px]"
      {...props}
    />
  );
}

export function LandingSaleBanner(props) {
  return (
    <CenteredActions
      gap="2"
      textSize="sm"
      weight="bold"
      px="4"
      py="2.5"
      cursor="pointer"
      {...props}
    />
  );
}

export function SaleEndDate(props) {
  return (
    <Text
      hidden
      weight="semibold"
      from="smallInline"
      className="text-white/90"
      {...props}
    />
  );
}

export function SaleDiscountTag(props) {
  return (
    <Text
      tone="white"
      rounded="lg"
      px="1"
      py="0.5"
      className="mx-1 bg-red-600/90"
      {...props}
    />
  );
}
