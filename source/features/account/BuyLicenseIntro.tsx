import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import type { ComponentProps } from "react";

export function BuyLicenseIntro(props: ComponentProps<typeof ContainerBox>) {
  return <ContainerBox position="relative" antialiased textAlign="center" mx="auto" {...props} />;
}
