import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

export function TestimonialsFadeFrame({
  shortened,
  ...props
}: Omit<StackProps, "shortened"> & { shortened: boolean }) {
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
