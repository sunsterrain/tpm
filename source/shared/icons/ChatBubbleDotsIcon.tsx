import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type ChatBubbleDotsIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function ChatBubbleDotsIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: ChatBubbleDotsIconProps) {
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
        d="M9 1C4.589 1 1 4.589 1 9C1 10.396 1.371 11.776 2.062 12.971C2.3 13.417 1.967 14.973 1.22 15.72C1.011 15.929 0.944 16.242 1.05 16.518C1.156 16.794 1.415 16.983 1.71 16.999C1.789 17.003 1.87 17.005 1.951 17.005C3.096 17.005 4.486 16.598 5.391 16.134C6.066 16.477 6.781 16.721 7.522 16.862C8.006 16.954 8.504 17 9 17C13.411 17 17 13.411 17 9C17 4.589 13.411 1 9 1ZM5.5 10C4.948 10 4.5 9.551 4.5 9C4.5 8.449 4.948 8 5.5 8C6.052 8 6.5 8.449 6.5 9C6.5 9.551 6.052 10 5.5 10ZM9 10C8.448 10 8 9.551 8 9C8 8.449 8.448 8 9 8C9.552 8 10 8.449 10 9C10 9.551 9.552 10 9 10ZM12.5 10C11.948 10 11.5 9.551 11.5 9C11.5 8.449 11.948 8 12.5 8C13.052 8 13.5 8.449 13.5 9C13.5 9.551 13.052 10 12.5 10Z"
        fill="currentColor"
      />
    </SvgIcon>
  );
}
