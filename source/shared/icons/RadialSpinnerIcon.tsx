import { joinClassNames } from "../utils/joinClassNames.ts";
import { SvgIcon } from "../ui/SvgIcon.tsx";
import type { SvgIconProps } from "../ui/SvgIcon.tsx";

type RadialSpinnerIconProps = Omit<SvgIconProps, "className" | "width" | "height"> & {
  className?: string;
  width?: number | string;
  height?: number | string;
};

export function RadialSpinnerIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: RadialSpinnerIconProps) {
  return (
    <SvgIcon
      {...rest}
      className={joinClassNames("loader-spin", className)}
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
    >
      <g clipPath="url(#clip0_38_2787)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8 0C8.41421 0 8.75 0.335786 8.75 0.75V3.25C8.75 3.66421 8.41421 4 8 4C7.58579 4 7.25 3.66421 7.25 3.25V0.75C7.25 0.335786 7.58579 0 8 0Z"
          className="loader-stick loader-stick-1"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.6573 2.34267C13.9502 2.63556 13.9502 3.11044 13.6573 3.40333L11.8893 5.17133C11.5964 5.46422 11.1216 5.46422 10.8287 5.17133C10.5358 4.87844 10.5358 4.40356 10.8287 4.11067L12.5967 2.34267C12.8896 2.04978 13.3644 2.04978 13.6573 2.34267Z"
          className="loader-stick loader-stick-2"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 8C12 7.58579 12.3358 7.25 12.75 7.25H15.25C15.6642 7.25 16 7.58579 16 8C16 8.41421 15.6642 8.75 15.25 8.75H12.75C12.3358 8.75 12 8.41421 12 8Z"
          className="loader-stick loader-stick-3"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M10.8287 10.8287C11.1216 10.5358 11.5964 10.5358 11.8893 10.8287L13.6573 12.5967C13.9502 12.8896 13.9502 13.3644 13.6573 13.6573C13.3644 13.9502 12.8896 13.9502 12.5967 13.6573L10.8287 11.8893C10.5358 11.5964 10.5358 11.1216 10.8287 10.8287Z"
          className="loader-stick loader-stick-4"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M8 12C8.41421 12 8.75 12.3358 8.75 12.75V15.25C8.75 15.6642 8.41421 16 8 16C7.58579 16 7.25 15.6642 7.25 15.25V12.75C7.25 12.3358 7.58579 12 8 12Z"
          className="loader-stick loader-stick-5"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M5.17133 10.8287C5.46422 11.1216 5.46422 11.5964 5.17133 11.8893L3.40333 13.6573C3.11044 13.9502 2.63556 13.9502 2.34267 13.6573C2.04978 13.3644 2.04978 12.8896 2.34267 12.5967L4.11067 10.8287C4.40356 10.5358 4.87844 10.5358 5.17133 10.8287Z"
          className="loader-stick loader-stick-6"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 8C0 7.58579 0.335786 7.25 0.75 7.25H3.25C3.66421 7.25 4 7.58579 4 8C4 8.41421 3.66421 8.75 3.25 8.75H0.75C0.335786 8.75 0 8.41421 0 8Z"
          className="loader-stick loader-stick-7"
          fill="currentColor"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2.34267 2.34267C2.63556 2.04978 3.11044 2.04978 3.40333 2.34267L5.17133 4.11067C5.46422 4.40356 5.46422 4.87844 5.17133 5.17133C4.87844 5.46422 4.40356 5.46422 4.11067 5.17133L2.34267 3.40333C2.04978 3.11044 2.04978 2.63556 2.34267 2.34267Z"
          className="loader-stick loader-stick-8"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="clip0_38_2787">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </SvgIcon>
  );
}
