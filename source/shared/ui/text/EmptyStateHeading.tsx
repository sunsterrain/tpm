import { Heading } from "../Heading.tsx";
import type { ComponentProps } from "react";

export function EmptyStateHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      level={3}
      scale="xl"
      weight="bold"
      className="text-gray-800 dark:text-white"
      mb="2"
      {...props}
    />
  );
}
