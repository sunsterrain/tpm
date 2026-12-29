import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type GiftIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function GiftIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: GiftIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.788 4.5H15.25C16.215 4.5 17 5.282 17 6.25C17 7.218 16.215 8 15.25 8H2.75C1.785 8 1 7.224 1 6.25C1 5.276 1.785 4.5 2.75 4.5H3.212C3.077 4.193 3 3.856 3 3.5C3 2.122 4.121 1 5.5 1C7.261 1 8.364 2.232 9 3.339C9.636 2.231 10.739 1 12.5 1C13.879 1 15 2.122 15 3.5C15 3.856 14.923 4.193 14.788 4.5ZM13.5 3.5C13.5 2.949 13.052 2.5 12.5 2.5C11.257 2.5 10.486 3.64 10.081 4.5H12.5C13.052 4.5 13.5 4.051 13.5 3.5ZM5.5 2.5C4.948 2.5 4.5 2.949 4.5 3.5C4.5 4.051 4.948 4.5 5.5 4.5H7.915C7.507 3.64 6.734 2.5 5.5 2.5Z"
        fill="currentColor"
      />
      <path d="M3 9.5V14.25C3 15.767 4.233 17 5.75 17H8.25V9.5H3Z" fill="currentColor" />
      <path d="M9.75 9.5V17H12.25C13.767 17 15 15.767 15 14.25V9.5H9.75Z" fill="currentColor" />
    </SvgIcon>
  );
}
