import { Stack } from "../components/ui/Stack.jsx";
import { SvgIcon } from "../components/ui/SvgIcon.jsx";

export function StatusIconFrame(props) {
  return (
    <Stack
      layout="block"
      position="relative"
      className="w-[18px] h-[18px]"
      {...props}
    />
  );
}

export function OrbitingStatusIcon(props) {
  return (
    <SvgIcon
      className="absolute -bottom-1 -end-1 z-20 animate-circle-motion"
      {...props}
    />
  );
}
