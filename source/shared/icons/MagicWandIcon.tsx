import { SvgIcon } from "../ui/SvgIcon.tsx";

import { MagicWandIconSection } from "./MagicWandIconSection.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type MagicWandIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string | number;
  height?: string | number;
};

export function MagicWandIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: MagicWandIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <MagicWandIconSection />
    </SvgIcon>
  );
}
