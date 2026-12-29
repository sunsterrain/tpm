import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ModularGridIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ModularGridIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ModularGridIconProps) {
  return (
    <SvgIcon
      className={className}
      width={width}
      height={height}
      {...rest}
      viewBox="0 0 18 18"
      fill="none"
    >
      <path
        d="M10.75 1H14.25C15.767 1 17 2.233 17 3.75V7.25C17 7.664 16.664 8 16.25 8H10.75C10.336 8 10 7.664 10 7.25V1.75C10 1.336 10.336 1 10.75 1Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.5 9.5H13.25C13.664 9.5 14 9.836 14 10.25V13.75C14 15.267 12.767 16.5 11.25 16.5H4.25C2.733 16.5 1.5 15.267 1.5 13.75V6.75C1.5 5.233 2.733 4 4.25 4H7.75C8.164 4 8.5 4.336 8.5 4.75V9.5ZM7 5.5H4.25C3.561 5.5 3 6.061 3 6.75V9.5H7V5.5ZM11.25 15C11.939 15 12.5 14.439 12.5 13.75V11H8.5V15H11.25Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
