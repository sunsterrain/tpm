import { SvgIcon } from "../ui/SvgIcon.tsx";
import { StrokePath } from "../ui/StrokePath.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ProfileLeafIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ProfileLeafIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ProfileLeafIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <StrokePath d="M9 7.25049C10.519 7.25049 11.75 6.01949 11.75 4.50049C11.75 2.98149 10.519 1.75049 9 1.75049C7.481 1.75049 6.25 2.98149 6.25 4.50049C6.25 6.01949 7.481 7.25049 9 7.25049Z" />
        <StrokePath d="M10.75 17.2505C10.75 17.2505 11.432 11.2595 17.25 10.7505C15.82 12.4405 17.25 15.7505 13.5 15.7505" />
        <StrokePath d="M11.2464 10.1799C10.5491 9.9079 9.79449 9.75049 8.99999 9.75049C6.44899 9.75049 4.26099 11.2805 3.29099 13.4705C2.92599 14.2955 3.37799 15.2444 4.23799 15.5157C5.21209 15.8233 6.46019 16.0853 7.88779 16.1856" />
      </g>
    </SvgIcon>
  );
}
