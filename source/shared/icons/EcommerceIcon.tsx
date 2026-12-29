import { SvgIcon } from "../ui/SvgIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type EcommerceIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function EcommerceIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: EcommerceIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M1.75,1.75l1.351,.338c.393,.098,.688,.424,.747,.825l1.153,7.838" />
        <StrokePath d="M15.25,13.25H4.5c-.69,0-1.25-.56-1.25-1.25h0c0-.69,.56-1.25,1.25-1.25H13.029c.43,0,.813-.275,.949-.684l1.333-4c.216-.648-.266-1.316-.949-1.316H4.118" />
        <circle cx="3.75" cy="15.75" fill="currentColor" r="1.25" stroke="none" />
        <circle cx="14.25" cy="15.75" fill="currentColor" r="1.25" stroke="none" />
      </g>
    </SvgIcon>
  );
}
