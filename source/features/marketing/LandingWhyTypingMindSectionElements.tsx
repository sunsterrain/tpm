import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function BuyLicenseGlowImage(props: ComponentProps<"img">) {
  return (
    <img
      className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
      {...props}
    />
  );
}

export function BuyLicenseLogo(props: TextProps) {
  return <Text box="8" rounded="lg" position="relative" layer="10" overflowHidden {...props} />;
}

export function LandingFeatureFigure(props: StackProps) {
  return <Stack w="2/3" squareAspect overflow="hidden" mx="auto" {...props} />;
}
