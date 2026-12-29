import { Heading } from "../../shared/ui/Heading.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ReviewsPanel(props: StackProps) {
  return <Stack padding="4" paddingSm="8" className="rounded-[30px]" space="10" {...props} />;
}

export function ReviewsHeaderGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap={10} justify="between" className="max-w-6xl" mx="auto" {...props} />;
}

export function ReviewsHeading(props: ComponentProps<typeof Heading>) {
  return <Heading layout="start" className="text-5xl sm:text-6xl" weight="semibold" {...props} />;
}
