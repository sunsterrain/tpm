import { StrokePath } from "../ui/StrokePath.tsx";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type CloudOffIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function CloudOffIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: CloudOffIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M6.09,4.34c.788-.98,1.996-1.59,3.374-1.59,2.362,0,4.278,1.827,4.464,4.141,1.601,.427,2.786,1.873,2.786,3.609,0,.906-.321,1.737-.856,2.386" />
        <StrokePath d="M12.5,14.25H4.75c-1.657,0-3-1.343-3-3,0-1.613,1.277-2.92,2.874-2.987-.075-.327-.124-.663-.124-1.013,0-.3,.029-.593,.085-.877" />
        <StrokePath d="M2 16L16 2" />
      </g>
    </SvgIcon>
  );
}
