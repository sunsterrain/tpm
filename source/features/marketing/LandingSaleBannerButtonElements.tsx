import { Box } from "../../shared/ui/Box.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function SaleBannerGlow(props: StackProps) {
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

type LandingSaleBannerProps = Omit<StackProps, "campaign"> & {
  campaign: Record<string, any> | null;
};

export function LandingSaleBanner({ campaign, ...props }: LandingSaleBannerProps) {
  return (
    <CenteredActions
      gap="2"
      textSize="sm"
      weight="bold"
      px="4"
      py="2.5"
      cursor="pointer"
      className={campaign ? "bg-gradient-to-r from-pink-500 to-red-600" : "bg-red-700"}
      {...props}
    />
  );
}

export function SaleEndDate(props: TextProps) {
  return <Text hidden weight="semibold" from="smallInline" className="text-white/90" {...props} />;
}

export function SaleDiscountTag(props: TextProps) {
  return (
    <Text tone="white" rounded="lg" px="1" py="0.5" className="mx-1 bg-red-600/90" {...props} />
  );
}
