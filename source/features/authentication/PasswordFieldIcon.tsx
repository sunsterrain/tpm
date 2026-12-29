import type { ComponentProps } from "react";

type PasswordFieldIconProps = Omit<ComponentProps<"svg">, "className" | "width" | "height"> & {
  className?: string;
  width?: string;
  height?: string;
};

export function PasswordFieldIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: PasswordFieldIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={width}
      height={height}
      viewBox="0 0 18 18"
      {...rest}
    >
      <g
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        stroke="currentColor"
      >
        <path d="M7.75,13.25H3.75c-1.105,0-2-.895-2-2V6.75c0-1.105,.895-2,2-2H14.25c1.105,0,2,.895,2,2v.25" />
        <circle cx="5.5" cy={9} r={1} fill="currentColor" data-stroke="none" stroke="none" />
        <circle cx={9} cy={9} r={1} fill="currentColor" data-stroke="none" stroke="none" />
        <rect x="10.75" y="12.25" width={6} height={4} rx={1} ry={1} />
        <path d="M12.25,12.25v-2c0-.828,.672-1.5,1.5-1.5h0c.828,0,1.5,.672,1.5,1.5v2" />
      </g>
    </svg>
  );
}
