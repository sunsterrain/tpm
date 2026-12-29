import { Stack } from "../../shared/ui/Stack.tsx";
import { SvgIcon } from "../../shared/ui/SvgIcon.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { SvgIconProps } from "../../shared/ui/SvgIcon.tsx";

export function StatusIconFrame(props: StackProps) {
  return <Stack layout="block" position="relative" className="w-[18px] h-[18px]" {...props} />;
}

export function OrbitingStatusIcon(props: SvgIconProps) {
  return <SvgIcon className="absolute -bottom-1 -end-1 z-20 animate-circle-motion" {...props} />;
}
