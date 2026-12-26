import { Box } from "../../shared/ui/Box.jsx";

export function TestimonialsFadeFrame({ shortened, ...props }) {
  return (
    <Box
      position="relative"
      layer="10"
      className={
        shortened
          ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
          : ""
      }
      {...props}
    />
  );
}
