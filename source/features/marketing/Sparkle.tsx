import { SvgIcon } from "../../shared/ui/SvgIcon.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { SvgIconProps } from "../../shared/ui/SvgIcon.tsx";
import type { Key } from "react";

type SparkleIconProps = Omit<SvgIconProps, "className" | "width" | "height" | "style"> & {
  className?: string;
  width?: string;
  height?: string;
  style?: { color: string | undefined; };
};

function SparkleIcon({
  className = "",
  width = "18px",
  height = "18px",
  ...rest
}: SparkleIconProps) {
  return (
    <SvgIcon className={className} width={width} height={height} viewBox="0 0 18 18" {...rest}>
      <g fill="currentColor">
        <path d="M16.025,8.303l-4.535-1.793-1.793-4.535c-.227-.572-1.168-.572-1.395,0l-1.793,4.535-4.535,1.793c-.286,.113-.475,.39-.475,.697s.188,.584,.475,.697l4.535,1.793,1.793,4.535c.113,.286,.39,.474,.697,.474s.584-.188,.697-.474l1.793-4.535,4.535-1.793c.286-.113,.475-.39,.475-.697s-.188-.584-.475-.697Z" />
      </g>
    </SvgIcon>
  );
}

interface SparkleProps {
  id?: Key;
  x?: string | number;
  y?: string | number;
  color?: string;
  delay?: any;
  scale?: any;
}

export const Sparkle = ({ id, x: left, y: top, color, delay, scale }: SparkleProps) => (
  <Box
    position="absolute"
    layer="20"
    clickThrough
    style={{
      left,
      top,
      opacity: 0,
      animation: `sparkle 0.8s infinite ${delay}s`,
      transform: `scale(${scale}) rotate(75deg)`,
    }}
    key={id}
  >
    <SparkleIcon
      size="5"
      style={{
        color,
      }}
    />
  </Box>
);
